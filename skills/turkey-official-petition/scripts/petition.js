/* Dilekçe çekirdeği (turkey-official-petition) — one core for the browser form and the Node CLI.
 *
 * It only arranges what the user typed. It never adds a fact, a date, a month, a reason, a
 * consequence or an attachment: every sentence in the petition is either the user's own text,
 * a placeholder in [brackets], or one of the fixed lines below (headings, the closing formula,
 * the 4982 sentence for a bilgi edinme request).
 *
 * Node:   node petition.js prepare veri.json        (draft to show the user, plus a check code)
 *         node petition.js render veri.json --kod XXXX-XXXX
 *         node petition.js template [dilekce|itiraz|bilgi]
 *         ("-" instead of a file name reads the JSON from standard input)
 * Browser: the same file is embedded in assets/dilekce-formu.html (scripts/build_petition_form.py).
 *
 * The check code only shows that the data did not change between "prepare" and "render".
 * It is not proof that a person approved anything.
 * No dependencies, no network, no files written. MIT licence, part of everyday-claude.
 */
(function (root) {
  "use strict";

  var VERSION = "2";
  var WIDTH = 72;
  var MAX_INPUT = 1000000;

  var TYPES = {
    dilekce: "Talep / şikâyet dilekçesi (3071)",
    itiraz: "Bir karara itiraz",
    bilgi: "Bilgi edinme başvurusu (4982)"
  };
  var TEXT_FIELDS = ["kurum", "birim", "yer", "konu", "ilgi", "karar", "numara", "ad", "adres", "telefon", "eposta", "tarih"];
  var FIELDS = ["tur"].concat(TEXT_FIELDS, ["olaylar", "talepler", "ekler", "eposta_cevap"]);

  var P = {
    tarih: "[GG.AA.YYYY]",
    kurum: "[KURUMUN ADI]",
    konu: "[Dilekçenin konusu, tek satır]",
    karar: "[İtiraz ettiğiniz kararın tarihi ve sayısı]",
    olay: "[Ne olduğunu kendi sözlerinizle yazın]",
    talep: "[Ne istediğinizi yazın]",
    bilgi: "[İstediğiniz bilgi veya belgeyi yazın]",
    ad: "[Ad Soyad]",
    adres: "[Açık adres]"
  };
  var BILGI_SENTENCE = "4982 sayılı Bilgi Edinme Hakkı Kanunu kapsamında aşağıdaki bilgi ve belgelerin tarafıma verilmesini talep ediyorum.";

  function InputError(message) {
    this.name = "InputError";
    this.message = message;
  }
  InputError.prototype = Object.create(Error.prototype);

  /* Invisible direction marks (RLO and friends) and control characters are removed: they could
   * make the list the user approves look different from the petition. Line breaks, tabs and
   * the emoji joiner stay. Everything else is kept as typed, apart from NFC normalization. */
  var INVISIBLE = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u061C\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
  function clean(value) {
    return String(value).normalize("NFC").replace(/\r\n?/g, "\n").replace(INVISIBLE, "").replace(/[ \t]+$/gm, "").trim();
  }

  function cleanList(list, field) {
    if (list === undefined || list === null) return [];
    if (!Array.isArray(list)) throw new InputError(field + " bir liste olmalı");
    var out = [];
    list.forEach(function (item, i) {
      if (typeof item !== "string") throw new InputError(field + "[" + i + "] metin olmalı");
      var c = clean(item);
      if (c) out.push(c);
    });
    return out;
  }

  /* Checks the shape and returns a normalized copy. Unknown keys are refused, so a model can't
   * slip in a field the form doesn't have (for example "zarar" or "tebligEdilmedi"). */
  function normalize(input) {
    if (input === null || typeof input !== "object" || Array.isArray(input)) {
      throw new InputError("Girdi bir JSON nesnesi olmalı");
    }
    Object.keys(input).forEach(function (key) {
      if (FIELDS.indexOf(key) === -1) throw new InputError("Bilinmeyen alan: " + key);
    });
    var tur = input.tur === undefined || input.tur === "" ? "dilekce" : input.tur;
    if (!Object.prototype.hasOwnProperty.call(TYPES, tur)) {
      throw new InputError("tur şunlardan biri olmalı: " + Object.keys(TYPES).join(", "));
    }
    var data = { v: VERSION, tur: tur };
    TEXT_FIELDS.forEach(function (key) {
      var value = input[key];
      if (value === undefined || value === null) value = "";
      if (typeof value !== "string") throw new InputError(key + " metin olmalı");
      data[key] = clean(value);
    });
    if (tur !== "itiraz") data.karar = "";
    data.olaylar = cleanList(input.olaylar, "olaylar");
    data.talepler = cleanList(input.talepler, "talepler");
    var ekler = input.ekler === undefined || input.ekler === null ? [] : input.ekler;
    if (!Array.isArray(ekler)) throw new InputError("ekler bir liste olmalı");
    data.ekler = [];
    ekler.forEach(function (ek, i) {
      if (ek === null || typeof ek !== "object" || Array.isArray(ek)) {
        throw new InputError("ekler[" + i + "] { \"ad\": ..., \"ekle\": true/false } olmalı");
      }
      Object.keys(ek).forEach(function (key) {
        if (key !== "ad" && key !== "ekle") throw new InputError("ekler[" + i + "]: bilinmeyen alan " + key);
      });
      if (typeof ek.ad !== "string") throw new InputError("ekler[" + i + "].ad metin olmalı");
      if (ek.ekle !== undefined && typeof ek.ekle !== "boolean") throw new InputError("ekler[" + i + "].ekle true ya da false olmalı");
      var ad = clean(ek.ad);
      // Having a document is not attaching it: only an explicit true puts it in EKLER.
      if (ad) data.ekler.push({ ad: ad, ekle: ek.ekle === true });
    });
    if (input.eposta_cevap !== undefined && typeof input.eposta_cevap !== "boolean") {
      throw new InputError("eposta_cevap true ya da false olmalı");
    }
    data.eposta_cevap = input.eposta_cevap === true && data.eposta !== "";
    return data;
  }

  function checkSize(text) {
    if (text.length > MAX_INPUT) throw new InputError("Girdi çok uzun (en fazla " + MAX_INPUT + " karakter)");
  }

  function parse(text) {
    checkSize(text);
    var obj;
    try {
      obj = JSON.parse(text.replace(/^\uFEFF/, ""));
    } catch (e) {
      throw new InputError("JSON okunamadı: " + e.message);
    }
    return normalize(obj);
  }

  function canonical(data) {
    var ordered = { v: data.v, tur: data.tur };
    TEXT_FIELDS.forEach(function (k) { ordered[k] = data[k]; });
    ordered.olaylar = data.olaylar;
    ordered.talepler = data.talepler;
    ordered.ekler = data.ekler.map(function (e) { return { ad: e.ad, ekle: e.ekle }; });
    ordered.eposta_cevap = data.eposta_cevap;
    return JSON.stringify(ordered);
  }

  function utf8(text) {
    var bytes = [];
    for (var i = 0; i < text.length; i++) {
      var cp = text.codePointAt(i);
      if (cp > 0xffff) i++;
      if (cp >= 0xd800 && cp <= 0xdfff) cp = 0xfffd;
      if (cp < 0x80) bytes.push(cp);
      else if (cp < 0x800) bytes.push(0xc0 | (cp >> 6), 0x80 | (cp & 63));
      else if (cp < 0x10000) bytes.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      else bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
    }
    return bytes;
  }

  /* FNV-1a, 32 bit: a short comparison code, not a security feature. */
  function code(data) {
    var bytes = utf8(canonical(data));
    var h = 0x811c9dc5;
    for (var i = 0; i < bytes.length; i++) {
      h ^= bytes[i];
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    var hex = ("00000000" + h.toString(16).toUpperCase()).slice(-8);
    return hex.slice(0, 4) + "-" + hex.slice(4);
  }

  function upperTr(text) {
    return text.replace(/i/g, "İ").replace(/ı/g, "I").toUpperCase();
  }

  /* Adds the dative suffix only where it is certain: the last word is an office word with the
   * possessive ending (BAŞKANLIĞI → BAŞKANLIĞINA, MÜDÜRLÜĞÜ → MÜDÜRLÜĞÜNE, BELEDİYESİ →
   * BELEDİYESİNE). Anything else, such as an abbreviation (İSKİ, İZSU, SGK), is left exactly as
   * typed, and the user is told to check it: "İSKİNE" would be wrong (r13 D1, 21 Dec 2026).
   * A few well-known abbreviations have one certain form with an apostrophe (İSKİ'YE, SGK'YA). */
  var SHORT_NAMES = { "SGK": "YA", "İZSU": "YA", "TOKİ": "YE", "İŞKUR": "A" };
  var OFFICE_WORDS = /^(?:.*(?:LIĞI|LİĞİ|LUĞU|LÜĞÜ)|BELEDİYESİ|DAİRESİ|MERKEZİ|KURUMU|KURULU|OKULU|İLKOKULU|ORTAOKULU|LİSESİ|FAKÜLTESİ|ÜNİVERSİTESİ|HASTANESİ|İDARESİ|ŞUBESİ|İŞLERİ|BİRİMİ|KOMİSYONU|ENSTİTÜSÜ|YÜKSEKOKULU)$/;
  function dative(upper) {
    var words = upper.split(/\s+/);
    if (/^[A-ZÇĞİÖŞÜ]{1,3}SKİ$/.test(upper)) return upper + "'YE"; // water authorities: İSKİ, ASKİ, BUSKİ
    if (Object.prototype.hasOwnProperty.call(SHORT_NAMES, upper)) return upper + "'" + SHORT_NAMES[upper];
    if (!OFFICE_WORDS.test(words[words.length - 1])) return upper;
    var last = upper.slice(-1);
    if (last === "I" || last === "U") return upper + "NA";
    if (last === "İ" || last === "Ü") return upper + "NE";
    return upper;
  }

  function addressee(data) {
    var lines = [];
    var kurum = data.kurum ? upperTr(data.kurum) : P.kurum;
    if (data.birim) {
      lines.push(kurum);
      lines.push(dative(upperTr(data.birim)));
    } else {
      lines.push(data.kurum ? dative(kurum) : P.kurum);
    }
    return lines;
  }

  function numbered(items, placeholder) {
    if (!items.length) return ["1- " + placeholder];
    return items.map(function (item, i) { return (i + 1) + "- " + item; });
  }

  function closing(data) {
    var how = data.eposta_cevap ? "yazılı olarak ve e-posta adresime" : "yazılı olarak";
    if (data.tur === "bilgi") return "Bilgi ve belgelerin tarafıma " + how + " verilmesini saygılarımla arz ederim.";
    return "Gereğinin yapılmasını ve sonucun tarafıma " + how + " bildirilmesini saygılarımla arz ederim.";
  }

  /* The petition as a list of lines: { t: text, a: "left" | "right" | "center" | "sig" }.
   * An empty text is a blank line. Every text is the user's own words, a placeholder in
   * [brackets] or a fixed line; nothing else can appear. The form shows these lines, and
   * render() turns the same lines into plain text. */
  function lines(data) {
    var out = [];
    function add(t, a) { out.push({ t: t, a: a || "left" }); }
    function list(items) { items.forEach(function (t) { add(t); }); }
    add(data.tarih || P.tarih, "right");
    add("");
    addressee(data).forEach(function (t) { add(t, "center"); });
    if (data.yer) add(upperTr(data.yer), "right");
    add("");
    add("KONU : " + (data.konu || P.konu));
    if (data.ilgi) add("İLGİ : " + data.ilgi);
    if (data.tur === "itiraz") add("İTİRAZ ETTİĞİM KARAR : " + (data.karar || P.karar));
    if (data.numara) add("NUMARA : " + data.numara);
    add("");
    if (data.tur === "bilgi") {
      if (data.olaylar.length) {
        add("AÇIKLAMALAR :");
        list(numbered(data.olaylar, P.olay));
        add("");
      }
      add(BILGI_SENTENCE);
      add("");
      add("İSTEDİĞİM BİLGİ VE BELGELER :");
      list(numbered(data.talepler, P.bilgi));
    } else {
      add("AÇIKLAMALAR :");
      list(numbered(data.olaylar, P.olay));
      add("");
      add("İSTEMİM :");
      list(numbered(data.talepler, P.talep));
    }
    add("");
    add(closing(data));
    add("");
    add(data.ad || P.ad, "sig");
    add("İmza", "sig");
    add("");
    add("ADRES : " + (data.adres || P.adres));
    if (data.telefon) add("TELEFON : " + data.telefon);
    if (data.eposta) add("E-POSTA : " + data.eposta);
    var attached = data.ekler.filter(function (e) { return e.ekle; });
    if (attached.length) {
      add("");
      add("EKLER :");
      list(attached.map(function (e, i) { return (i + 1) + "- " + e.ad; }));
    }
    return out;
  }

  function spaces(n) { return n > 0 ? new Array(n + 1).join(" ") : ""; }

  /* The petition as plain text (for copying, the CLI and tools without a browser). */
  function render(data) {
    var all = lines(data);
    var sigWidth = 0;
    all.forEach(function (l) { if (l.a === "sig") sigWidth = Math.max(sigWidth, l.t.length); });
    return all.map(function (l) {
      if (l.a === "right") return spaces(WIDTH - l.t.length) + l.t;
      if (l.a === "center") return spaces(Math.floor((WIDTH - l.t.length) / 2)) + l.t;
      if (l.a === "sig") return spaces(WIDTH - sigWidth) + l.t;
      return l.t;
    }).join("\n") + "\n";
  }

  /* A money fine goes to a court within a short time, not to the office. True when the text
   * looks like the user got one. It reads loosely on purpose (TRAFIK, "ceza yedim", "EDS
   * cezası"), but not prisons, school discipline, criminal courts, or asking that others be
   * fined. The note is worded as a question of fact ("ediyorsanız"), so a wrong guess is cheap. */
  var FINE_NOTE = "DURUN: Bir para cezasına itiraz ediyorsanız bu dilekçe yanlış yere gidebilir ve süreniz dolabilir. Trafik cezasında ve çoğu belediye cezasında genellikle 15 gün içinde adliyedeki sulh ceza hakimliğine başvurulur. İmar ve vergi cezalarının yolu farklıdır. Ceza kâğıdında yazan yere ve süreye uyun.";
  // SGK fines are the other way round: the objection goes to SGK itself (5510 m.102).
  var SGK_FINE_NOTE = "SGK para cezasına itiraz, cezanın size bildirilmesinden itibaren 15 gün içinde SGK'ya verilir (5510 m.102). Ceza kâğıdında yazan birime ve süreye bakın, geç kalmayın.";
  function plain(text) {
    return text.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/\s+/g, " ");
  }
  function isSgk(data) {
    return /(^|[^a-z])sgk([^a-z]|$)|sosyal g[uü]venlik/.test(plain([data.kurum, data.birim, data.konu, data.karar].concat(data.olaylar).join("\n")));
  }
  function mentionsFine(data) {
    if (data.tur === "bilgi" || /sulh ceza/.test(plain(data.kurum + " " + data.birim))) return false;
    var text = plain([data.konu, data.ilgi, data.karar].concat(data.olaylar, data.talepler).join("\n"))
      .replace(/ceza(evi|evl|land|si[zl])\S*|(disiplin|hapis) ceza\S*|(sulh|agir|ağir|asliye) ceza|ceza (dava|mahkeme|hakim|infaz|kurul)\S*/g, "");
    if (data.tur !== "itiraz") {
      text = text.replace(/ceza\S* (kesil|yazil|veril|uygulan)(sin|mesin|masin|mesi|masi|meli|mali)\S*/g, "");
    }
    return /ceza|idari yaptirim/.test(text);
  }
  function fineNote(data) { return mentionsFine(data) && !isSgk(data) ? FINE_NOTE : ""; }

  /* Notes for the user. They never change the petition. */
  function warnings(data) {
    var w = [];
    var stop = fineNote(data);
    if (stop) w.push(stop);
    else if (mentionsFine(data)) w.push(SGK_FINE_NOTE);
    if (!data.ad) w.push("Ad soyad boş: imzalamadan önce yazın. Adı, imzası ve adresi olmayan dilekçe incelenmez (3071 m.6/c).");
    if (!data.adres) w.push("Adres boş: imzalamadan önce yazın. Adresi olmayan dilekçe incelenmez (3071 m.6/c).");
    if (!data.konu) w.push("Konu boş: konusu belli olmayan dilekçe incelenmez (3071 m.6/a).");
    if (!data.kurum) w.push("Kurum boş: dilekçenin kime gideceğini yazın.");
    if (!data.olaylar.length && data.tur !== "bilgi") w.push("Olanlar kısmı boş: ne olduğunu kendi sözlerinizle yazın.");
    if (!data.talepler.length) w.push(data.tur === "bilgi" ? "İstediğiniz bilgi veya belge yazılmadı." : "Ne istediğiniz yazılmadı.");
    if (data.tur === "itiraz" && !data.karar) w.push("İtiraz ettiğiniz kararın tarihi ve sayısı yazılmadı.");
    if (/^[1-9]\d{10}$/.test(data.numara.replace(/\s/g, ""))) w.push("Numara 11 haneli: T.C. kimlik numaranızsa silin. Değilse başına ne olduğunu yazın (örnek: Abone no …).");
    else if (/^[\d\s.\/-]+$/.test(data.numara)) w.push("Numaranın başına ne olduğunu yazın (örnek: Abone no " + data.numara + ").");
    if (data.konu.indexOf("\n") !== -1) w.push("Konu tek satır olmalı.");
    if (data.tarih && !/^\d{2}\.\d{2}\.\d{4}$/.test(data.tarih)) w.push("Tarihi GG.AA.YYYY biçiminde yazın (örnek: 05.01.2027).");
    var lastWord = data.birim || data.kurum;
    if (lastWord && dative(upperTr(lastWord)) === upperTr(lastWord) && (!/(NA|NE|YA|YE|['’][AE])$/.test(upperTr(lastWord)) || /(BELED[Iİ]YE|ADL[Iİ]YE|ANE)$/.test(upperTr(lastWord)))) {
      w.push("Dilekçenin en üstündeki " + (data.birim ? "birim" : "kurum") + " adına bakın: \"-e\" ya da \"-a\" ekiyle bitmeli (örnek: … BELEDİYE BAŞKANLIĞINA, … MÜDÜRLÜĞÜNE). Bitmiyorsa tam adını yazın ya da eki kendiniz ekleyin.");
    }
    if (data.eposta && !data.eposta_cevap) w.push("E-posta yazdınız ama cevabın e-postayla da gönderilmesini seçmediniz.");
    return w;
  }

  /* What the user reads and approves: the petition itself, as a draft, then notes that are not
   * part of it. (Until v0.14.0-rc.1 this was a separate list; in chat tests people said "yes"
   * and still had no petition.) */
  function draft(data) {
    var stop = fineNote(data);
    var out = (stop ? [stop, ""] : []).concat(["=== DİLEKÇE TASLAĞI (" + TYPES[data.tur] + ") ===", "", render(data).replace(/\n$/, ""), "", "=== TASLAĞIN SONU: aşağısı dilekçeye girmez ==="]);
    var w = warnings(data).filter(function (x) { return x !== stop; });
    var no = data.ekler.filter(function (x) { return !x.ekle; });
    if (no.length) w.push("EKLER'e yazılmayan belgeler: " + no.map(function (x) { return x.ad.replace(/\n/g, " "); }).join("; ") + ". Ekleyecekseniz söyleyin.");
    if (w.length) {
      out.push("Notlar:");
      w.forEach(function (x) { out.push("  - " + x); });
    }
    out.push("Kontrol kodu: " + code(data) + " (yalnızca karşılaştırma içindir; onayın kanıtı değildir)");
    out.push("Her satırı okuyun: bilgileriniz aktarılırken hata olmuş olabilir. Doğruysa \"evet\" yazın; yanlış ya da eksik varsa söyleyin.");
    return out.join("\n") + "\n";
  }

  var api = {
    VERSION: VERSION,
    TYPES: TYPES,
    PLACEHOLDERS: P,
    BILGI_SENTENCE: BILGI_SENTENCE,
    InputError: InputError,
    normalize: normalize,
    parse: parse,
    code: code,
    lines: lines,
    render: render,
    draft: draft,
    warnings: warnings,
    fineNote: fineNote,
    upperTr: upperTr
  };

  function cli(argv, io) {
    var usage = "Kullanım:\n  node petition.js prepare VERI.json\n  node petition.js render VERI.json --kod XXXX-XXXX\n  node petition.js template [dilekce|itiraz|bilgi]\n(VERI.json yerine - yazarsanız JSON standart girdiden okunur.)\n";
    var cmd = argv[0];
    try {
      if (cmd === "template") {
        var tur = argv[1] || "dilekce";
        io.out(render(normalize({ tur: tur })));
        return 0;
      }
      if ((cmd !== "prepare" && cmd !== "render") || !argv[1]) {
        io.err(usage);
        return 2;
      }
      var data = parse(io.read(argv[1]));
      if (cmd === "prepare") {
        io.out(draft(data));
        return 0;
      }
      var k = argv.indexOf("--kod");
      var given = k !== -1 ? String(argv[k + 1] || "").trim().toUpperCase() : "";
      if (!given) {
        io.err("render için --kod gerekli. Önce prepare çalıştırın, taslağı kullanıcıya gösterin ve onayını alın.\n");
        return 2;
      }
      if (given !== code(data)) {
        io.err("Kod uyuşmuyor (" + given + " ≠ " + code(data) + "): bilgiler onaydan sonra değişmiş. prepare'i yeniden çalıştırın. Kullanıcının onay mesajında kendi yazdığı bir ekleme dışında bir şey değiştiyse yeni taslağı yeniden onaylatın.\n");
        return 3;
      }
      io.out(render(data));
      if (fineNote(data)) io.err(FINE_NOTE + "\n");
      io.err("Not: kod yalnızca bilgilerin prepare'den sonra değişmediğini gösterir; kullanıcının onayının kanıtı değildir.\n");
      return 0;
    } catch (e) {
      if (e instanceof InputError) {
        io.err("Hata: " + e.message + "\n");
        return 2;
      }
      throw e;
    }
  }
  api.cli = cli;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
    if (typeof require !== "undefined" && require.main === module) {
      var fs = require("fs");
      var status = cli(process.argv.slice(2), {
        read: function (file) { return fs.readFileSync(file === "-" ? 0 : file, "utf8"); },
        out: function (s) { process.stdout.write(s); },
        err: function (s) { process.stderr.write(s); }
      });
      process.exitCode = status;
    }
  } else {
    root.PetitionCore = api;
  }
})(this);
