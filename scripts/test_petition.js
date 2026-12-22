// Tests for the petition core, its CLI and the offline form. No model, no dependencies.
//   node --test scripts/test_petition.js
// The browser part opens the built form in headless Chrome or Edge (through the DevTools
// protocol and Node's own WebSocket) and is skipped if neither browser is found.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync, spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SKILL = path.join(ROOT, "skills", "turkey-official-petition");
const CORE_PATH = path.join(SKILL, "scripts", "petition.js");
const FORM_PATH = path.join(SKILL, "assets", "dilekce-formu.html");
const WEB_PATH = path.join(ROOT, "docs", "tr", "dilekce", "index.html");
const SRC_PATH = path.join(ROOT, "scripts", "petition_form", "form.src.html");
const core = require(CORE_PATH);

const MONTHS = /\b(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\b/iu;

// The user's own words from the conversation that went wrong in the r12 review.
const WATER = {
  tur: "dilekce",
  konu: "Su faturasına itiraz",
  olaylar: ["Su faturam bu ay 2400 geldi.", "Önceden 950 civarıydı."],
  talepler: ["Faturaya itiraz ediyorum."],
  ekler: [{ ad: "Su faturası", ekle: false }]
};

const FULL = {
  tur: "itiraz",
  kurum: "Kadıköy Belediye Başkanlığı",
  birim: "Fen İşleri Müdürlüğü",
  yer: "Kadıköy / İstanbul",
  konu: "Çukurun onarılması talebimin reddine itiraz",
  ilgi: "12.11.2026 tarihli ve 2026/1234 sayılı başvurum",
  karar: "02.12.2026 tarihli ve 2026/55 sayılı karar",
  numara: "Dosya no 445566",
  olaylar: ["Sokağımızdaki çukur 3 aydır duruyor.", "Başvurum gerekçe gösterilmeden reddedildi."],
  talepler: ["Kararın geri alınmasını istiyorum."],
  ekler: [{ ad: "Ret yazısı", ekle: true }, { ad: "Fotoğraflar", ekle: false }, { ad: "Başvuru dekontu", ekle: true }],
  ad: "Ayşe Yılmaz",
  adres: "Caferağa Mah. Örnek Sok. No: 1\nKadıköy / İstanbul",
  telefon: "0555 000 00 00",
  eposta: "ayse@example.com",
  eposta_cevap: true,
  tarih: "05.01.2027"
};

function userStrings(input) {
  const d = core.normalize(input);
  return ["kurum", "birim", "yer", "konu", "ilgi", "karar", "numara", "ad", "adres", "telefon", "eposta", "tarih"]
    .map((k) => d[k]).concat(d.olaylar, d.talepler, d.ekler.map((e) => e.ad)).filter(Boolean);
}

function out(input) { return core.render(core.normalize(input)); }

function cli(args, stdin) {
  const r = spawnSync(process.execPath, [CORE_PATH, ...args], { input: stdin, encoding: "utf8", timeout: 30000 });
  if (r.error) throw r.error;
  return { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

function tmpJson(obj) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dilekce-test-"));
  const file = path.join(dir, "veri.json");
  fs.writeFileSync(file, typeof obj === "string" ? obj : JSON.stringify(obj), "utf8");
  return file;
}

// ---------------------------------------------------------------- data integrity

test("approved statements appear word for word", () => {
  const text = out(FULL);
  for (const s of userStrings(FULL).filter((s) => !["kurum", "birim"].includes(s))) {
    if (s === FULL.kurum || s === FULL.birim || s === FULL.yer) continue;
    if (FULL.ekler.some((e) => e.ad === s && !e.ekle)) continue;
    assert.ok(text.includes(s), "missing: " + s);
  }
  assert.ok(text.includes("KADIKÖY BELEDİYE BAŞKANLIĞI"));
  assert.ok(text.includes("FEN İŞLERİ MÜDÜRLÜĞÜNE"));
  assert.ok(text.includes("1- Sokağımızdaki çukur 3 aydır duruyor.\n2- Başvurum gerekçe gösterilmeden reddedildi."));
});

test("the r12 water-bill mistakes cannot happen", () => {
  const text = out(WATER);
  assert.doesNotMatch(text, MONTHS, "no month the user didn't give");
  assert.ok(!/ortalama/i.test(text), "no 'average'");
  assert.ok(!/\bTL\b/.test(text), "no unit the user didn't give");
  assert.ok(!text.includes("EKLER"), "a bill the user has is not an attachment");
  assert.ok(!text.includes("Su faturası\n") && !/\d- Su faturası/.test(text));
  assert.ok(text.includes("1- Su faturam bu ay 2400 geldi.\n2- Önceden 950 civarıydı."));
});

test("no invented dates or numbers: only the user's text, numbering and fixed lines", () => {
  for (const tur of ["dilekce", "itiraz", "bilgi"]) {
    const input = { tur, kurum: "Muhtarlık", konu: "Bir konu", olaylar: ["Bir şey oldu."], talepler: ["Bir istek."] };
    let text = out(input).replace(core.BILGI_SENTENCE, "").replace(/^\s*\d+- /gm, "");
    for (const s of userStrings(input)) text = text.split(s).join("");
    assert.doesNotMatch(text, /\d/, tur + ": a digit appeared that the user didn't type");
    assert.doesNotMatch(text, MONTHS, tur + ": a month appeared");
  }
});

test("random inputs: output is the user's text plus fixed lines only", () => {
  let seed = 20261221;
  const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 2 ** 32);
  const alphabet = "abcçdefgğhıijklmnoöprsştuüvyzABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ .,;:!?'\"<>&/\\()-_\n\t🙂ẞé";
  const word = () => Array.from({ length: 1 + Math.floor(rnd() * 40) }, () => alphabet[Math.floor(rnd() * alphabet.length)]).join("");
  const list = () => Array.from({ length: Math.floor(rnd() * 4) }, word);
  for (let i = 0; i < 300; i++) {
    const input = {
      tur: ["dilekce", "itiraz", "bilgi"][i % 3], kurum: word(), birim: rnd() < 0.5 ? word() : "", konu: word(),
      olaylar: list(), talepler: list(), ekler: list().map((ad) => ({ ad, ekle: rnd() < 0.5 })), ad: word(), adres: word()
    };
    const data = core.normalize(input);
    const text = core.render(data);
    for (const s of data.olaylar.concat(data.talepler, [data.konu, data.ad, data.adres])) {
      if (s) assert.ok(text.includes(s), "case " + i + " lost: " + JSON.stringify(s));
    }
    for (const e of data.ekler) {
      if (!e.ekle) {
        const listed = text.split("\n").some((l) => l.replace(/^\d+- /, "") === e.ad && /^\d+- /.test(l) && text.includes("EKLER :"));
        const asItem = data.olaylar.concat(data.talepler).includes(e.ad) || data.ekler.some((x) => x.ekle && x.ad === e.ad);
        if (!asItem) assert.ok(!listed, "case " + i + ": unselected attachment listed");
      }
    }
    let rest = text.replace(core.BILGI_SENTENCE, "").replace(/^\s*\d+- /gm, "");
    const users = userStrings(input).sort((a, b) => b.length - a.length);
    for (const s of users) rest = rest.split(s).join("").split(core.upperTr(s)).join("");
    assert.doesNotMatch(rest, /\d/, "case " + i + ": digit appeared");
  }
});

test("a fine gets a stop note; prisons, discipline, requests to fine others and the right court don't", () => {
  const fine = (o) => core.fineNote(core.normalize(o)) !== "";
  const FINES = ["Trafik cezasına itiraz", "TRAFIK CEZASI", "TRAFİK CEZASI", "Trafik  cezası", "Hiz cezasi yedim", "Belediye cezasına itiraz",
    "Kırmızı ışık cezası", "EDS cezası geldi", "Emniyet kemeri cezası", "Hız sınırı cezası", "radar cezası", "park cezası",
    "Trafikte ceza yedim", "Zabıta dükkanıma ceza kesti", "Bana ceza kesildi", "Yere çöp atma cezasına itiraz", "Gürültü cezası",
    "ceza makbuzu geldi", "ceza tutanağı", "İdari yaptırım uygulandı", "İdari para cezası"];
  for (const text of FINES) {
    for (const o of [{ konu: text }, { olaylar: [text] }, { talepler: [text] }]) {
      assert.ok(fine(o), "dilekce: " + text);
      assert.ok(fine({ ...o, tur: "itiraz" }), "itiraz: " + text);
    }
    assert.ok(fine({ tur: "itiraz", karar: text }), "karar: " + text);
  }
  const OTHERS = ["Cezaevinde yatan kardeşime para gönderilmedi", "Park cezaevi inşaatı", "Oğluma verilen disiplin cezasına itiraz",
    "Kaldırıma park edenlere ceza kesilsin", "Kaldırıma park edenlere ceza kesilmesini istiyorum", "Sorumluların cezalandırılmasını istiyorum",
    "Ceza davası dosyası", "Eczane açılsın", "Su faturasına itiraz"];
  for (const text of OTHERS) assert.ok(!fine({ konu: text, olaylar: [text] }), text);
  assert.ok(!fine({ tur: "itiraz", kurum: "İstanbul Nöbetçi Sulh Ceza Hakimliği", konu: "Trafik cezasına itiraz" }));
  assert.ok(!fine({ tur: "bilgi", talepler: ["2025 yılında kesilen park cezası sayısı"] }));
  assert.ok(!fine(WATER) && !fine(FULL));
  // SGK fines: the objection goes to SGK (5510 m.102), so no stop, but the 15 days are named.
  for (const o of [{ kurum: "SGK", konu: "İdari para cezasına itiraz" }, { kurum: "Sosyal Güvenlik İl Müdürlüğü", olaylar: ["Bana ceza geldi"] }, { konu: "SGK cezası" }]) {
    assert.ok(!fine({ ...o, tur: "itiraz" }));
    assert.match(core.warnings(core.normalize({ ...o, tur: "itiraz" })).join("\n"), /15 gün içinde SGK'ya/);
  }

  // It stands above the draft, once.
  const out = core.draft(core.normalize({ konu: "Trafik cezası" }));
  assert.ok(out.startsWith("DURUN: "));
  assert.equal(out.split("DURUN").length, 2);
});

test("a number without a name, a T.C. number and office names without the suffix get a note", () => {
  const w = (o) => core.warnings(core.normalize(o)).join("\n");
  assert.match(w({ numara: "1203344" }), /Abone no 1203344/);
  assert.match(w({ numara: "12345678901" }), /T\.C\. kimlik numaranızsa silin/);
  assert.doesNotMatch(w({ numara: "12345678901" }), /Abone no 1/);
  assert.doesNotMatch(w({ numara: "Abone no 1203344" }), /Numara/);
  for (const kurum of ["Kadıköy Devlet Hastane", "Çağlayan Adliye", "Kayseri belediye"]) assert.match(w({ kurum }), /ekiyle bitmeli/, kurum);
  for (const kurum of ["PTT'A", "TÜİK'e", "TÜİK\u2019e", "Kayseri Belediyesi"]) assert.doesNotMatch(w({ kurum }), /ekiyle bitmeli/, kurum);
  assert.match(core.render(core.normalize({ kurum: "Ege Üniversitesi", birim: "Öğrenci İşleri" })), /ÖĞRENCİ İŞLERİNE/);
});

test("only attachments marked to attach are listed, numbered in order", () => {
  const text = out(FULL);
  assert.ok(text.includes("EKLER :\n1- Ret yazısı\n2- Başvuru dekontu\n"));
  assert.ok(!text.includes("Fotoğraflar"));
  const none = out({ ...FULL, ekler: [{ ad: "Fotoğraflar", ekle: false }, { ad: "Fatura" }] });
  assert.ok(!none.includes("EKLER"));
  assert.ok(!none.includes("Fotoğraflar") && !none.includes("Fatura\n"));
});

test("empty and missing fields give placeholders, never a negative statement", () => {
  for (const input of [{}, { tur: "" }, { olaylar: [], talepler: ["   "], ekler: [] }, { kurum: null, olaylar: null }]) {
    const text = out(input);
    for (const p of ["[GG.AA.YYYY]", "[KURUMUN ADI]", "[Dilekçenin konusu, tek satır]", "[Ne olduğunu kendi sözlerinizle yazın]",
      "[Ne istediğinizi yazın]", "[Ad Soyad]", "[Açık adres]"]) {
      assert.ok(text.includes(p), "missing placeholder " + p);
    }
    assert.ok(!/(edilmemiştir|yapılmamıştır|bildirilmemiştir|olmamıştır)/.test(text));
    assert.ok(!text.includes("TELEFON") && !text.includes("E-POSTA") && !text.includes("EKLER") && !text.includes("İLGİ"));
  }
  assert.ok(out({ tur: "itiraz" }).includes("İTİRAZ ETTİĞİM KARAR : [İtiraz ettiğiniz kararın tarihi ve sayısı]"));
  assert.ok(!out({ tur: "dilekce", karar: "x" }).includes("İTİRAZ"), "karar only for itiraz");
});

test("no T.C. kimlik field exists", () => {
  assert.throws(() => core.normalize({ tc: "11111111111" }), core.InputError);
  assert.ok(!/T\.C\./.test(out(FULL)));
});

test("unknown keys and wrong types are refused", () => {
  for (const bad of [{ zarar: "x" }, { tebligEdilmedi: true }, { olaylar: "tek metin" }, { olaylar: [1] },
    { ekler: [{ ad: "x", ekle: "true" }] }, { ekler: [{ ad: "x", ekle: true, tarih: "1" }] }, { ekler: ["x"] },
    { tur: "dava" }, { kurum: 5 }, { eposta_cevap: "evet" }, [], null, "metin"]) {
    assert.throws(() => core.normalize(bad), core.InputError, JSON.stringify(bad));
  }
});

test("Turkish and special characters survive; capitals follow Turkish rules", () => {
  const input = { kurum: "istanbul ılıca muhtarlığı", olaylar: ["Çığ, şüphe, ğ, İ ı, â î û — “tırnak” & <etiket> 'tek' \"çift\" 🙂"] };
  const text = out(input);
  assert.ok(text.includes("İSTANBUL ILICA MUHTARLIĞINA"));
  assert.ok(text.includes(input.olaylar[0]));
  assert.equal(core.upperTr("kadıköy belediye başkanlığı"), "KADIKÖY BELEDİYE BAŞKANLIĞI");
  const cases = { "Ankara Valiliği": "ANKARA VALİLİĞİNE", "Kadıköy Kaymakamlığı": "KADIKÖY KAYMAKAMLIĞINA",
    "Okul Müdürlüğüne": "OKUL MÜDÜRLÜĞÜNE", "SGK": "SGK'YA\n", "Fakülte Dekanlığı": "FAKÜLTE DEKANLIĞINA", "Okulu": "OKULUNA", "Atatürk Ortaokulu": "ATATÜRK ORTAOKULUNA", "Cumhuriyet İlkokulu": "CUMHURİYET İLKOKULUNA", "Fen Lisesi": "FEN LİSESİNE",
    // r13 D1: abbreviations ending in İ or U must not get -NE/-NA ("İSKİNE" was wrong)
    "İSKİ": "İSKİ'YE\n", "İZSU": "İZSU'YA\n", "buski": "BUSKİ'YE\n", "İŞKUR": "İŞKUR'A\n", "TOKİ": "TOKİ'YE\n", "PTT": "PTT\n", "ESKİ": "ESKİ'YE\n", "Ankara Büyükşehir Belediyesi": "ANKARA BÜYÜKŞEHİR BELEDİYESİNE" };
  for (const [k, v] of Object.entries(cases)) assert.ok(out({ kurum: k }).includes(v), k);
  for (const k of ["PTT", "Kayseri belediye"]) assert.ok(core.warnings(core.normalize({ kurum: k })).some((w) => w.includes("en üstündeki kurum adına")), k);
  for (const k of ["SGK", "İSKİ"]) assert.ok(!core.warnings(core.normalize({ kurum: k })).some((w) => w.includes("en üstündeki")), k);
  assert.ok(!core.warnings(core.normalize({ kurum: "Kadıköy Belediye Başkanlığı" })).some((w) => w.includes("en üstündeki")));
});

test("invisible direction and control characters are removed, emoji joiners kept", () => {
  const d = core.normalize({ olaylar: ["abc\u202Edef\u200Fghi\u0007", "👩\u200D💻 tab\there"] });
  assert.equal(d.olaylar[0], "abcdefghi");
  assert.equal(d.olaylar[1], "👩\u200D💻 tab\there");
});

test("NFC, line endings and trailing spaces are normalized, nothing else", () => {
  const a = core.normalize({ olaylar: ["Mu\u0308du\u0308rlu\u0308k\r\nikinci satır   "] });
  const b = core.normalize({ olaylar: ["Müdürlük\nikinci satır"] });
  assert.deepEqual(a.olaylar, b.olaylar);
  assert.equal(core.code(a), core.code(b));
  const c = core.normalize({ olaylar: ["  iki  boşluk  korunur "] });
  assert.equal(c.olaylar[0], "iki  boşluk  korunur");
});

test("very long input is kept whole; oversized JSON is refused", () => {
  const long = "Ç".repeat(25000) + " uzun " + "ş".repeat(25000);
  const t0 = Date.now();
  const text = out({ olaylar: [long], konu: "k".repeat(5000) });
  assert.ok(text.includes(long));
  assert.ok(Date.now() - t0 < 2000);
  assert.throws(() => core.parse(JSON.stringify({ konu: "x".repeat(1000001) })), core.InputError);
});

test("user text can't become HTML or code in the core", () => {
  const evil = "<img src=x onerror=alert(1)><script>alert(2)</script>\u2028${process.exit(1)}`";
  const text = out({ olaylar: [evil], kurum: evil });
  assert.ok(text.includes(evil));
});

// ---------------------------------------------------------------- check code

test("the check code changes when any field changes", () => {
  const base = core.code(core.normalize(FULL));
  const edits = {
    tur: "dilekce", kurum: "x", birim: "x", yer: "x", konu: "x", ilgi: "x", karar: "x", numara: "x", ad: "x", adres: "x",
    telefon: "x", eposta: "x", tarih: "06.01.2027", eposta_cevap: false,
    olaylar: FULL.olaylar.slice(0, 1), talepler: ["Başka"],
    ekler: FULL.ekler.map((e, i) => (i === 1 ? { ...e, ekle: true } : e))
  };
  for (const [k, v] of Object.entries(edits)) {
    assert.notEqual(core.code(core.normalize({ ...FULL, [k]: v })), base, k);
  }
  assert.notEqual(core.code(core.normalize({ ...FULL, olaylar: FULL.olaylar.slice().reverse() })), base, "order");
  const reordered = Object.fromEntries(Object.entries(FULL).reverse());
  assert.equal(core.code(core.normalize(reordered)), base, "key order doesn't matter");
  assert.match(base, /^[0-9A-F]{4}-[0-9A-F]{4}$/);
});

// ---------------------------------------------------------------- CLI

test("CLI: prepare, render with the right code, refuse a stale or missing code", () => {
  const file = tmpJson(FULL);
  const p = cli(["prepare", file]);
  assert.equal(p.status, 0);
  const code = /Kontrol kodu: ([0-9A-F]{4}-[0-9A-F]{4})/.exec(p.stdout)[1];
  assert.ok(p.stdout.includes("onayın kanıtı değildir"));
  // The draft the user approves is the petition itself, whole and unchanged; notes come after it.
  const [draft, notes] = p.stdout.split("=== TASLAĞIN SONU");
  assert.ok(draft.includes(core.render(core.normalize(FULL))));
  assert.ok(!draft.includes("Fotoğraflar") && notes.includes("EKLER'e yazılmayan belgeler: Fotoğraflar."));
  const r = cli(["render", file, "--kod", code]);
  assert.equal(r.status, 0);
  assert.equal(r.stdout, core.render(core.normalize(FULL)));
  assert.ok(r.stderr.includes("onayının kanıtı değildir"));
  const lower = cli(["render", file, "--kod", code.toLowerCase()]);
  assert.equal(lower.status, 0);

  fs.writeFileSync(file, JSON.stringify({ ...FULL, olaylar: [...FULL.olaylar, "Bir de bunu ekledim."] }));
  const stale = cli(["render", file, "--kod", code]);
  assert.equal(stale.status, 3);
  assert.equal(stale.stdout, "");
  assert.ok(stale.stderr.includes("yeniden onaylatın"));
  const none = cli(["render", file]);
  assert.equal(none.status, 2);
  assert.equal(none.stdout, "");
});

test("CLI: stdin, bad JSON, unknown key, usage, template", () => {
  const s = cli(["prepare", "-"], JSON.stringify(WATER));
  assert.equal(s.status, 0);
  assert.ok(!s.stdout.includes("EKLER :"));
  assert.equal(cli(["prepare", "-"], "{bozuk").status, 2);
  assert.equal(cli(["prepare", "-"], '{"zarar":"x"}').status, 2);
  assert.equal(cli(["prepare", "-"], "\uFEFF" + JSON.stringify(WATER)).status, 0);
  assert.equal(cli([]).status, 2);
  assert.equal(cli(["template", "dava"]).status, 2);
  for (const tur of ["dilekce", "itiraz", "bilgi"]) {
    const t = cli(["template", tur]);
    assert.equal(t.status, 0);
    assert.equal(t.stdout, core.render(core.normalize({ tur })));
  }
});

// ---------------------------------------------------------------- SKILL.md and the form file

test("the fixed template in SKILL.md is exactly what the core prints", () => {
  const skill = fs.readFileSync(path.join(SKILL, "SKILL.md"), "utf8");
  const after = skill.split("**C. No form and no Node.js.**")[1];
  const block = /```\n([\s\S]*?)\n```/.exec(after)[1];
  assert.equal(block + "\n", core.render(core.normalize({ tur: "dilekce" })));
});

test("the form embeds the current core and is up to date with its source", () => {
  const html = fs.readFileSync(FORM_PATH, "utf8");
  const src = fs.readFileSync(SRC_PATH, "utf8").replace(/\r\n/g, "\n");
  const coreText = fs.readFileSync(CORE_PATH, "utf8").replace(/\r\n/g, "\n").replace(/\n+$/, "");
  assert.equal(html, src.replace("/*@@PETITION_CORE@@*/", coreText), "run python scripts/build_petition_form.py");
});

test("the form makes no network requests, stores nothing and never parses user text as HTML", () => {
  const html = fs.readFileSync(FORM_PATH, "utf8");
  assert.ok(!/https?:\/\//i.test(html), "no web address at all");
  const tags = html.replace(/<meta[^>]*>/g, "").match(/<[a-z][^>]*>/gi);
  for (const tag of tags) {
    assert.ok(!/\s(src|href|action|formaction|srcset|poster|data|background)\s*=\s*["']?(?![#"'])/i.test(tag), "external resource attribute: " + tag);
  }
  assertSafe(html);
});

// For both copies: no storage or network calls, no user text parsed as HTML, no inline handlers or redirects.
function assertSafe(html) {
  assert.ok(!/<[^>]*\son[a-z]+\s*=/i.test(html.replace(/<script>[\s\S]*?<\/script>/g, "")), "inline event handler");
  assert.ok(!/http-equiv\s*=\s*["']?refresh/i.test(html), "redirect");
  for (const banned of ["fetch(", "XMLHttpRequest", "WebSocket", "EventSource", "sendBeacon", "localStorage", "sessionStorage",
    "indexedDB", "document.cookie", "innerHTML", "outerHTML", "insertAdjacentHTML", "document.write", "eval(", "new Function",
    "import(", "@import", "url(", "serviceWorker", "postMessage", "window.open"]) {
    assert.ok(!html.includes(banned), "found " + banned);
  }
  assert.match(html, /<meta http-equiv="Content-Security-Policy" content="default-src 'none'; [^"]*form-action 'none'; base-uri 'none'">/);
  assert.match(html, /<form id="f" autocomplete="off"/);
  assert.match(html, /<html lang="tr">/);
}

test("the website copy is the same form and program, sends nothing, and says it is a trial", () => {
  const web = fs.readFileSync(WEB_PATH, "utf8");
  const offline = fs.readFileSync(FORM_PATH, "utf8");
  const part = (html, from, to) => { const i = html.indexOf(from), j = html.lastIndexOf(to); assert.ok(i >= 0 && j > i, from); return html.slice(i, j); };
  assert.equal(part(web, '<main class="layout">', "</main>"), part(offline, '<main class="layout">', "</main>"), "the form differs");
  assert.equal(part(web, "<script>", "</body>"), part(offline, "<script>", "</body>"), "the program differs");
  const csp = /<meta http-equiv="Content-Security-Policy"[^>]*>/;
  assert.equal(csp.exec(web)[0], csp.exec(offline)[0], "the security policy differs");
  assertSafe(web);
  // The only addresses are links the user has to click; they open in a new tab, so nothing typed is lost.
  assert.deepEqual(web.match(/<a [^>]*href="(?!#)[^>]*>/g).filter((a) => !a.includes('target="_blank" rel="noopener')), []);
  assert.deepEqual(web.match(/\s(?:src|href|action|srcset)="(?!#)[^"]*"/g), [' href="../"', ' href="https://github.com/Potatohh/everyday-claude/blob/main/LICENSE"',
    ' href="https://github.com/Potatohh/everyday-claude/issues/new?template=petition-rc-feedback.yml"']);
  assert.ok(!web.includes("Bu sayfa internete bağlanmaz"), "a web page can't say it never uses the internet");
  assert.match(web, /deneme sürümüdür; bu formu henüz hiçbir avukat incelemedi/);
  assert.match(web, /resmî bir devlet sitesi değildir ve dilekçenizi hiçbir kuruma göndermez/);
  assert.match(web, /Anthropic ile bağlantısı yoktur/);
  assert.match(web, /<meta name="robots" content="noindex">/);
});

// ---------------------------------------------------------------- real browser

function findBrowser() {
  const candidates = [process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"];
  return candidates.find((p) => p && fs.existsSync(p));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const START_LIMIT = 20000; // ms for the browser to start
const REPLY_LIMIT = 15000; // ms for the browser to answer one command
const BROWSER_LIMIT = 55000; // ms the browser may run in total (the test itself is limited to 60 s)

// A browser left running keeps Node alive, so a failed test would never end. That's why startup,
// each command and the whole browser run have a limit, and the browser is stopped after a failure too.
async function openBrowser(exe) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "dilekce-browser-"));
  const proc = spawn(exe, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run",
    "--no-default-browser-check", "--disable-extensions", "--disable-background-networking", "--disable-sync",
    // GitHub's Ubuntu 24.04 runners block Chrome's sandbox; the page under test is our own local file.
    ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank"],
    { stdio: "ignore" });
  let gone = ""; // why the browser is no longer running
  const exited = new Promise((res) => {
    proc.once("exit", (code, signal) => { gone = gone || "the browser stopped (" + (signal || "exit code " + code) + ")"; res(); });
    proc.once("error", (e) => { gone = gone || "the browser couldn't start: " + e.message; res(); });
  });
  const limit = setTimeout(() => { gone = gone || "the browser was stopped after " + BROWSER_LIMIT / 1000 + " s"; proc.kill("SIGKILL"); }, BROWSER_LIMIT);
  let ws;
  const close = async () => {
    // Ask politely, without waiting for the answer; then stop it for certain.
    try { ws.send(JSON.stringify({ id: 0, method: "Browser.close" })); } catch (e) { /* not connected */ }
    await Promise.race([exited, sleep(2000)]);
    clearTimeout(limit);
    proc.kill("SIGKILL"); // does nothing if it has already stopped
    await Promise.race([exited, sleep(2000)]);
    try { ws.close(); } catch (e) { /* not connected */ }
    proc.unref();
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { /* the browser may still hold a file */ }
  };
  try {
    // The port file can exist before its text is written, and the port can open before the first page exists: poll for both.
    const portFile = path.join(profile, "DevToolsActivePort");
    const deadline = Date.now() + START_LIMIT;
    let page, last = "no page yet";
    while (!page) {
      if (gone) throw new Error(gone + " before it was ready");
      if (Date.now() > deadline) throw new Error("the browser wasn't ready within " + START_LIMIT / 1000 + " s (last problem: " + last + ")");
      try {
        const port = (/^(\d+)\n/.exec(fs.readFileSync(portFile, "utf8")) || [])[1];
        if (!port) throw new Error("the port file is still empty");
        const list = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(2000) });
        page = (await list.json()).find((t) => t.type === "page");
      } catch (e) { last = e.message; }
      if (!page) await sleep(100);
    }
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => {
      const timer = setTimeout(() => rej(new Error("no DevTools connection within " + REPLY_LIMIT / 1000 + " s")), REPLY_LIMIT);
      ws.onopen = () => { clearTimeout(timer); res(); };
      ws.onerror = () => { clearTimeout(timer); rej(new Error("the DevTools connection failed")); };
    });
  } catch (e) {
    await close();
    throw e;
  }
  let id = 0;
  const waiting = new Map();
  const events = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); } else if (msg.method) events.push(msg);
  };
  ws.onclose = async () => {
    await Promise.race([exited, sleep(500)]); // so the message can say why the browser stopped
    for (const answer of waiting.values()) answer(null);
    waiting.clear();
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id;
    const timer = setTimeout(() => { waiting.delete(n); rej(new Error("no answer from the browser to " + method + " within " + REPLY_LIMIT / 1000 + " s")); }, REPLY_LIMIT);
    waiting.set(n, (msg) => { clearTimeout(timer); if (msg) res(msg); else rej(new Error((gone || "the connection closed") + " during " + method)); });
    if (ws.readyState !== WebSocket.OPEN) { waiting.get(n)(null); waiting.delete(n); return; }
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.error) throw new Error("Runtime.evaluate: " + r.error.message);
    if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result.result.value;
  };
  return { send, evaluate, events, close };
}

const browserExe = findBrowser();
const open = async (b, file) => {
  await b.send("Page.navigate", { url: "file:///" + file.replace(/\\/g, "/").replace(/^\//, "") });
  for (let i = 0; i < 50; i++) {
    if (await b.evaluate("document.readyState === 'complete' && !!window.PetitionCore").catch(() => false)) return;
    await sleep(100);
  }
  throw new Error("the form didn't load: " + file);
};

test("real browser: both copies warn about the time limit for an itiraz, print without empty pages, and forget on Back",
  { skip: browserExe || process.env.CI ? false : "no Chrome or Edge found", timeout: 60000 }, async () => {
    assert.ok(browserExe, "no Chrome or Edge found (set CHROME_PATH)");
    const b = await openBrowser(browserExe);
    try {
      await b.send("Network.enable");
      await b.send("Page.enable");
      const pages = async (landscape) => {
        const r = await b.send("Page.printToPDF", { landscape, preferCSSPageSize: false, paperWidth: 8.27, paperHeight: 11.69 });
        return Buffer.from(r.result.data, "base64").toString("latin1").match(/\/Type\s*\/Page\b/g).length;
      };
      const type = (n) => b.evaluate(`(() => { const t = document.querySelector('#olaylar textarea'); t.value = ${JSON.stringify("Uzun satır.\n")}.repeat(${n}); t.dispatchEvent(new Event('input', { bubbles: true })); if (!document.getElementById('onay').checked) document.getElementById('onay').click(); })()`);
      for (const file of [FORM_PATH, WEB_PATH]) {
        await open(b, file);
        const hidden = () => b.evaluate("document.getElementById('itiraz-not').offsetHeight === 0");
        assert.equal(await hidden(), true);
        await b.evaluate("document.querySelector('input[value=itiraz]').click()");
        assert.equal(await hidden(), false, "the itiraz warning must show");
        await type(1);
        assert.match(await b.evaluate("document.getElementById('durum').textContent"), /köşeli parantezli boş yerler var/);
        assert.equal(await pages(false), 1, "a short petition is one page: " + file);
        assert.equal(await pages(true), 1, "one page in landscape too: " + file);
        await type(150);
        assert.ok(await pages(true) >= 4, "a long petition must not be cut off in landscape: " + file);
        // What the browser does when Back restores a page from its cache.
        await b.evaluate("window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))");
        assert.deepEqual(await b.evaluate("[document.querySelector('#olaylar textarea').value, document.getElementById('onay').checked]"), ["", false]);
      }
      const requests = b.events.filter((e) => e.method === "Network.requestWillBeSent").map((e) => e.params.request.url);
      assert.deepEqual(requests.filter((u) => !u.startsWith("file:")), [], "unexpected requests");
    } finally {
      await b.close();
    }
  });

test("real browser: offline form, preview equals the CLI, approval resets on change, no HTML injection",
  // In CI a missing browser is a failure, not a silent skip.
  { skip: browserExe || process.env.CI ? false : "no Chrome or Edge found", timeout: 60000 }, async () => {
    assert.ok(browserExe, "no Chrome or Edge found (set CHROME_PATH)");
    const b = await openBrowser(browserExe);
    try {
      await b.send("Network.enable");
      await b.send("Page.enable");
      const url = "file:///" + FORM_PATH.replace(/\\/g, "/").replace(/^\//, "");
      await b.send("Page.navigate", { url });
      for (let i = 0; i < 50; i++) {
        if (await b.evaluate("document.readyState === 'complete' && !!window.PetitionCore").catch(() => false)) break; // no answer mid-navigation: ask again
        await new Promise((r) => setTimeout(r, 100));
      }
      const fill = `(async (d) => {
        const fire = (el) => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
        const set = (id, v) => { const el = document.getElementById(id); el.value = v; fire(el); };
        document.querySelector('input[name=tur][value=' + d.tur + ']').click();
        for (const k of ['kurum','birim','yer','konu','ilgi','karar','numara','ad','adres','telefon','eposta','tarih']) set(k, d[k] || '');
        const cb = document.getElementById('eposta_cevap'); if (cb.checked !== !!d.eposta_cevap) cb.click();
        const rows = async (list, btn, values, sel) => {
          while (document.querySelectorAll('#' + list + ' > .row').length < values.length) document.getElementById(btn).click();
          const r = document.querySelectorAll('#' + list + ' > .row');
          values.forEach((v, i) => { const el = r[i].querySelector(sel); el.value = v; fire(el); });
        };
        await rows('olaylar', 'olay-ekle', d.olaylar, 'textarea');
        await rows('talepler', 'talep-ekle', d.talepler, 'textarea');
        await rows('ekler', 'ek-ekle', d.ekler.map(e => e.ad), '.ek-ad');
        document.querySelectorAll('#ekler > .row').forEach((r, i) => { const c = r.querySelector('.ek-ekle'); if (c.checked !== d.ekler[i].ekle) c.click(); });
        return true;
      })`;
      const evil = "<img src=x onerror=\"window.__hacked=1\"><script>window.__hacked=2</script>";
      const data = { ...FULL, olaylar: [...FULL.olaylar, evil] };
      await b.evaluate(fill + "(" + JSON.stringify(data) + ")");

      const preview = await b.evaluate("Array.from(document.querySelectorAll('#preview .l')).map(d => ({ t: d.textContent, a: d.className.replace('l ', '') }))");
      assert.deepEqual(preview, core.lines(core.normalize(data)), "preview lines differ from the core");
      const browserRender = await b.evaluate("PetitionCore.render(PetitionCore.normalize(" + JSON.stringify(data) + "))");
      const cliRender = cli(["render", tmpJson(data), "--kod", core.code(core.normalize(data))]).stdout;
      assert.equal(browserRender, cliRender, "form and CLI text differ");
      assert.equal(await b.evaluate("window.__hacked === undefined && document.querySelectorAll('#preview img, #preview script').length === 0"), true);

      const state = () => b.evaluate("({ onay: document.getElementById('onay').checked, copy: document.getElementById('kopyala').disabled, print: document.getElementById('yazdir').disabled, status: document.getElementById('durum').textContent })");
      let s = await state();
      assert.deepEqual([s.onay, s.copy, s.print], [false, true, true], "buttons start disabled");
      // Printing before approval (Ctrl+P) shows a note instead of the petition.
      await b.send("Emulation.setEmulatedMedia", { media: "print" });
      const printed = () => b.evaluate("({ petition: getComputedStyle(document.querySelector('#preview .l')).visibility, note: getComputedStyle(document.getElementById('print-note')).display })");
      assert.deepEqual(await printed(), { petition: "hidden", note: "block" });
      await b.evaluate("document.getElementById('onay').click()");
      assert.deepEqual(await printed(), { petition: "visible", note: "none" });
      await b.evaluate("document.getElementById('onay').click()");
      await b.send("Emulation.setEmulatedMedia", { media: "" });
      s = await state();
      await b.evaluate("document.getElementById('onay').click()");
      s = await state();
      assert.deepEqual([s.onay, s.copy, s.print], [true, false, false]);
      assert.ok(s.status.includes(core.code(core.normalize(data))));
      assert.ok(s.status.includes("onayın kanıtı değildir"));
      // Any change after approval cancels it, even typing the same value back.
      await b.evaluate("(() => { const el = document.getElementById('konu'); el.value = el.value + ' '; el.dispatchEvent(new Event('input', { bubbles: true })); })()");
      s = await state();
      assert.deepEqual([s.onay, s.copy, s.print], [false, true, true], "approval must reset after a change");
      assert.ok(s.status.includes("Bilgiler değişti"));
      await b.evaluate("document.getElementById('onay').click()");
      await b.evaluate("document.querySelector('#ekler > .row .ek-ekle').click()");
      s = await state();
      assert.deepEqual([s.onay, s.copy], [false, true], "ticking an attachment resets approval too");
      await b.evaluate("document.getElementById('onay').click()");
      await b.evaluate("document.querySelector('#olaylar > .row .row-head button').click()");
      s = await state();
      assert.deepEqual([s.onay, s.copy], [false, true], "deleting a row resets approval too");

      // A fine: the note shows, and approval needs the extra tick. Taking the word out removes it.
      const setKonu = (v) => b.evaluate(`(() => { const el = document.getElementById('konu'); el.value = ${JSON.stringify(v)}; el.dispatchEvent(new Event('input', { bubbles: true })); })()`);
      const fineBox = () => b.evaluate("[getComputedStyle(document.getElementById('ceza-wrap')).display === 'none', document.getElementById('ceza-degil').checked, /DURUN/.test(document.getElementById('uyari-listesi').textContent)]");
      await setKonu("Trafik cezasına itiraz");
      assert.deepEqual(await fineBox(), [false, false, true]);
      await b.evaluate("document.getElementById('onay').click()");
      s = await state();
      assert.deepEqual([s.onay, s.copy, s.print], [false, true, true], "a fine can't be approved without the extra tick");
      await b.evaluate("document.getElementById('ceza-degil').click()");
      await b.evaluate("document.getElementById('onay').click()");
      s = await state();
      assert.deepEqual([s.onay, s.copy, s.print], [true, false, false]);
      await b.evaluate("document.getElementById('ceza-degil').click()");
      s = await state();
      assert.deepEqual([s.onay, s.copy], [false, true], "unticking it cancels the approval");
      await setKonu("Su faturası");
      assert.deepEqual(await fineBox(), [true, false, false]);

      // Nothing is stored and nothing leaves the page.
      assert.equal(await b.evaluate("localStorage.length + sessionStorage.length"), 0);
      await b.evaluate("document.getElementById('onay').click()");
      await b.evaluate("window.__before_reload = 1");
      await b.send("Page.reload", { ignoreCache: false });
      for (let i = 0; i < 50; i++) {
        if (await b.evaluate("window.__before_reload === undefined && document.readyState === 'complete' && !!window.PetitionCore").catch(() => false)) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      const after = await b.evaluate("({ reloaded: window.__before_reload === undefined, values: Array.from(document.querySelectorAll('input[type=text], input[type=tel], input[type=email], textarea')).map(e => e.value).join(''), checked: Array.from(document.querySelectorAll('input[type=checkbox]')).some(c => c.checked), copy: document.getElementById('kopyala').disabled, tur: document.querySelector('input[name=tur]:checked').value })");
      assert.deepEqual(after, { reloaded: true, values: "", checked: false, copy: true, tur: "dilekce" }, "a reload must start empty and unapproved");
      const requests = b.events.filter((e) => e.method === "Network.requestWillBeSent").map((e) => e.params.request.url);
      assert.deepEqual(requests.filter((u) => !u.startsWith("file:")), [], "unexpected requests: " + requests.join(", "));
    } finally {
      await b.close();
    }
  });
