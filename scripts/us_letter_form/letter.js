/* US letter core: one small program behind the letter form (scripts/build_us_letter_form.py).
 *
 * Three letters, all under federal rules that apply in every state:
 *   debt    dispute to a debt collector            15 U.S.C. 1692g
 *   credit  dispute to a credit bureau             15 U.S.C. 1681i
 *   card    billing error notice to a card issuer  15 U.S.C. 1666, 12 CFR 1026.13
 *
 * It only arranges what the user typed or ticked. Every sentence in a letter is the user's own
 * text, a fixed sentence for an option the user chose, or a [blank]. It works out no deadline.
 * No dependencies, no network. MIT licence, part of everyday-claude.
 */
(function (root) {
  "use strict";

  var TYPES = { debt: "Debt collector", credit: "Credit report", card: "Credit card charge" };
  var TEXT_FIELDS = ["name", "address", "date", "to", "toAddress", "ref", "theirDate", "creditor", "amount",
    "last4", "statementDate", "merchant", "chargeDate", "reason"];
  var FIELDS = ["type"].concat(TEXT_FIELDS, ["details", "items", "enclosures", "noWork", "mailOnly"]);

  /* What the user can choose, and the sentence it puts in the letter. */
  var REASONS = {
    debt: {
      unknown: ["I don't recognize this debt", "I dispute this debt. I do not recognize it."],
      notmine: ["I don't owe this debt", "I dispute this debt. I do not owe it."],
      amount: ["The amount is wrong", "I dispute the amount of this debt."]
    },
    card: {
      notme: ["I didn't make or allow this charge", "I did not make or authorize this charge."],
      twice: ["I was charged twice for one purchase", "I was charged more than once for the same purchase."],
      wrong: ["The amount is wrong", "The amount charged is wrong."],
      cancelled: ["I cancelled, but they kept charging me", "I cancelled with this seller before this charge was made. I did not authorize the charge."],
      missing: ["I paid but never got it", "The goods or services I paid for were not delivered."],
      refund: ["The seller gave a refund, but it isn't on my statement", "A refund or credit the seller issued is not on my statement."],
      other: ["Something else (explain below)", ""]
    }
  };
  var FIXES = {
    remove: ["Remove it", "Please remove this item from my file."],
    notmine: ["Remove it: it isn't mine", "This account is not mine. Please remove it from my file."],
    correct: ["Correct it (say how)", "Please correct this item."]
  };
  var BUREAUS = {
    Equifax: "Equifax Information Services LLC\nP.O. Box 740256\nAtlanta, GA 30374-0256",
    Experian: "Experian\nP.O. Box 4500\nAllen, TX 75013",
    TransUnion: "TransUnion Consumer Solutions\nP.O. Box 2000\nChester, PA 19016-2000"
  };

  var P = {
    name: "[Your name]",
    address: "[Your mailing address]",
    date: "[Date]",
    to: { debt: "[Collection company name]", credit: "[Credit bureau]", card: "[Card company name]" },
    toAddress: { debt: "[Address on their letter]", credit: "[Bureau's dispute address]", card: "[Address for billing inquiries on your statement]" },
    ref: "[Reference number on their letter]",
    reason: "[Choose what is wrong]",
    company: "[Company name on the report]",
    wrong: "[What is wrong, in your words]",
    fix: "[Choose: remove or correct]",
    statementDate: "[Date of the first statement that shows it]",
    merchant: "[Name of the charge on your statement]",
    amount: "[Amount]",
    account: "[Write your account number here by hand]",
    birth: "[Write by hand]",
    signature: "[Sign here]"
  };

  function InputError(message) { this.name = "InputError"; this.message = message; }
  InputError.prototype = Object.create(Error.prototype);

  /* Invisible direction marks and control characters are removed, so the preview the user reads
   * can't differ from the letter. Line breaks, tabs and the emoji joiner stay. */
  var INVISIBLE = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u061C\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
  function clean(value) {
    return String(value).normalize("NFC").replace(/\r\n?/g, "\n").replace(INVISIBLE, "").split("\n").map(function (x) { return x.trimEnd(); }).join("\n").trim();
  }
  /* A full number typed by mistake is cut to its last four digits, so it can't be printed. An expiry date is dropped. */
  function lastFour(value) {
    var digits = value.replace(/\b\d\d? ?\/ ?\d\d(\d\d)?\b/g, "").replace(/\D/g, "");
    return digits.length >= 4 ? digits.slice(-4) : value;
  }
  function has(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
  function text(obj, key, where) {
    var v = obj[key];
    if (v === undefined || v === null) return "";
    if (typeof v !== "string") throw new InputError(where + key + " must be text");
    return clean(v);
  }
  function flag(obj, key, where) {
    if (obj[key] !== undefined && typeof obj[key] !== "boolean") throw new InputError(where + key + " must be true or false");
    return obj[key] === true;
  }
  function list(input, key) {
    var v = input[key];
    if (v === undefined || v === null) return [];
    if (!Array.isArray(v)) throw new InputError(key + " must be a list");
    return v;
  }
  function objects(input, key, allowed) {
    return list(input, key).map(function (x, i) {
      var where = key + "[" + i + "].";
      if (x === null || typeof x !== "object" || Array.isArray(x)) throw new InputError(key + "[" + i + "] must be an object");
      Object.keys(x).forEach(function (k) { if (allowed.indexOf(k) === -1) throw new InputError(where + k + " is not a known field"); });
      return [x, where];
    });
  }

  /* Checks the shape and returns a clean copy. Unknown keys are refused. Fields that belong to
   * another letter are emptied, so nothing hidden on the page can end up in the letter. */
  var OWN = { debt: ["ref", "theirDate", "creditor", "amount", "reason"], credit: ["ref"],
    card: ["last4", "statementDate", "merchant", "chargeDate", "amount", "reason"] };
  function normalize(input) {
    if (input === null || typeof input !== "object" || Array.isArray(input)) throw new InputError("The input must be an object");
    Object.keys(input).forEach(function (k) { if (FIELDS.indexOf(k) === -1) throw new InputError("Unknown field: " + k); });
    var type = input.type === undefined || input.type === "" ? "debt" : input.type;
    if (!has(TYPES, type)) throw new InputError("type must be one of: " + Object.keys(TYPES).join(", "));
    var d = { type: type };
    TEXT_FIELDS.forEach(function (k, i) {
      d[k] = text(input, k, "");
      if (i >= 5 && OWN[type].indexOf(k) === -1) d[k] = ""; // the first five are in every letter
    });
    d.last4 = lastFour(d.last4);
    if (d.reason && !has(REASONS[type], d.reason)) throw new InputError("Unknown reason: " + d.reason);
    d.details = list(input, "details").map(function (x, i) {
      if (typeof x !== "string") throw new InputError("details[" + i + "] must be text");
      return clean(x);
    }).filter(Boolean);
    if (type === "credit") d.details = [];
    d.items = type !== "credit" ? [] : objects(input, "items", ["company", "last4", "wrong", "fix", "should"]).map(function (p) {
      var o = {};
      ["company", "last4", "wrong", "fix", "should"].forEach(function (k) { o[k] = text(p[0], k, p[1]); });
      if (o.fix && !has(FIXES, o.fix)) throw new InputError(p[1] + "fix must be one of: " + Object.keys(FIXES).join(", "));
      o.last4 = lastFour(o.last4);
      if (o.fix !== "correct") o.should = "";
      return o;
    }).filter(function (o) { return o.company || o.last4 || o.wrong || o.fix; });
    // Having a document is not enclosing it: only an explicit true lists it.
    d.enclosures = objects(input, "enclosures", ["name", "attach"]).map(function (p) {
      return { name: text(p[0], "name", p[1]), attach: flag(p[0], "attach", p[1]) };
    }).filter(function (o) { return o.name; });
    d.noWork = flag(input, "noWork", "") && type === "debt";
    d.mailOnly = flag(input, "mailOnly", "") && type === "debt";
    return d;
  }

  function lines(d) {
    var out = [];
    var add = function (t, a) { String(t).split("\n").forEach(function (x) { out.push({ t: x, a: a || "left" }); }); };
    var gap = function () { add(""); };
    var para = function (t) { add(t); gap(); };

    add(d.name || P.name);
    para(d.address || P.address);
    para(d.date || P.date);
    // A bureau's address usually starts with its name already.
    if (d.type !== "credit" || !d.toAddress || (d.to && d.toAddress.indexOf(d.to) !== 0)) add(d.to || P.to[d.type]);
    para(d.toAddress || P.toAddress[d.type]);

    if (d.type === "debt") {
      add("Re: Dispute of debt, reference number " + (d.ref || P.ref), "bold");
      if (d.creditor) add("Creditor you named: " + d.creditor);
      if (d.amount) add("Amount you say I owe: " + d.amount);
      gap();
      para("To whom it may concern:");
      para(d.theirDate ? "I am writing about your letter dated " + d.theirDate + "." : "I am writing about the debt you contacted me about.");
      para(d.reason ? REASONS.debt[d.reason][1] : P.reason);
      d.details.forEach(para);
      para("Please stop collecting this debt" + (d.reason === "amount" ? ", or at least the part I dispute," : "") + " until you send me verification of it, as 15 U.S.C. § 1692g(b) requires for a written dispute made within the validation period.");
      add("Please also send me:");
      add("1. The name and address of the original creditor, if different from the current creditor.");
      para("2. An itemization of the amount, including any interest, fees, payments and credits.");
      para("If you report this debt to a credit bureau, you must also report that I dispute it (15 U.S.C. § 1692e(8)).");
      if (d.noWork) para("Calls at work are inconvenient for me. Do not call me there.");
      if (d.mailOnly) para("Do not call, text or email me about this debt. Write to me at the address above.");
      para("This letter is not an acknowledgment that I owe this debt.");
    } else if (d.type === "credit") {
      add("Re: Dispute of information in my credit file", "bold");
      if (d.ref) add("Report or file number: " + d.ref);
      add("Date of birth: " + P.birth);
      para("Social Security number: " + P.birth);
      para("To whom it may concern:");
      para("I dispute the following information in my credit file:");
      var items = d.items.length ? d.items : [{ company: "", last4: "", wrong: "", fix: "", should: "" }];
      items.forEach(function (o, i) {
        add((i + 1) + ". " + (o.company || P.company) + (o.last4 ? ", account ending in " + o.last4 : ""), "bold");
        if (o.wrong || o.fix !== "notmine") add("What is wrong: " + (o.wrong || P.wrong), "keep");
        add(o.fix ? FIXES[o.fix][1] + (o.should ? " It should say: " + o.should : "") : P.fix, "keep");
        gap();
      });
      para("Please investigate these items. Correct or delete anything that is inaccurate, incomplete or cannot be verified, and send me the results in writing, as 15 U.S.C. § 1681i requires.");
    } else {
      add("Re: Billing error notice", "bold");
      add("Account number: " + P.account + (d.last4 ? " (ends in " + d.last4 + ")" : ""));
      gap();
      para("To whom it may concern:");
      para("I believe there is a billing error on my account. It first appears on my statement dated " + (d.statementDate || P.statementDate) + ".");
      add("Charge: " + (d.merchant || P.merchant));
      if (d.chargeDate) add("Date of the charge: " + d.chargeDate);
      para("Amount I dispute: " + (d.amount || P.amount));
      if (!d.reason) para(P.reason);
      else if (REASONS.card[d.reason][1]) para(REASONS.card[d.reason][1]);
      d.details.forEach(para);
      if (d.reason === "other" && !d.details.length) para(P.wrong);
      para("Please correct this error and credit my account for the disputed amount and any related finance or other charges, or send me a written explanation, as 15 U.S.C. § 1666 and 12 CFR § 1026.13 require.");
    }

    var enc = d.enclosures.filter(function (x) { return x.attach; });
    // "end" lines stay on the same printed page as the last paragraph: no page with only a signature.
    out[out.length - 1].a = "end";
    ["Sincerely,", "", P.signature, "", d.name || P.name].forEach(function (t) { add(t, "end"); });
    if (enc.length) {
      gap();
      add("Enclosures (copies):");
      enc.forEach(function (x, i) { add((i + 1) + ". " + x.name); });
    }
    return out;
  }

  function render(d) { return lines(d).map(function (l) { return l.t; }).join("\n").replace(/\n+$/, "") + "\n"; }

  /* Everything the user typed, in one string, for the checks below. */
  function typed(d) {
    return TEXT_FIELDS.filter(function (k) { return k !== "reason"; }).map(function (k) { return d[k]; }).concat(d.details,
      d.items.map(function (o) { return [o.company, o.last4, o.wrong, o.should].join(" "); }), d.enclosures.map(function (o) { return o.name; })).join("\n");
  }

  /* Choices the letter makes no sense without. On paper they would only be an empty line. */
  function missing(d) {
    if (d.type === "credit") {
      if (!d.items.length) return "Describe at least one mistake first.";
      return d.items.every(function (o) { return o.company && o.fix && (o.wrong || o.fix === "notmine"); }) ? "" :
        "For every mistake, fill in the company, what is wrong and what the bureau should do.";
    }
    if (!d.reason) return "Choose what is wrong first.";
    return d.reason === "other" && !d.details.length ? "Say what is wrong, in part 4." : "";
  }

  /* Situations where this letter is the wrong first step. The form asks for an extra tick. */
  var STOPS = {
    court: "Stop: did you get court papers? A letter to the collector does not answer a lawsuit. You must answer the court, or appear, by the date on the papers, or you can lose automatically. Call the court clerk (find the number yourself, not on the letter) and legal aid today: lawhelp.org. If it is only a threat and no papers came, you can go on.",
    debit: "Stop: is this a debit card or bank account? This letter is for credit cards. Call your bank now, at the number on your card: the longer you wait, the more you can lose. Then confirm it in writing.",
    theft: "Stop: did someone use your identity? Start at IdentityTheft.gov, the federal site. It is free, and its report gives you stronger rights than this letter alone.",
    pay: "Stop: your own words may read as if you agree that you owe the debt or promise to pay. In some states that can restart the time they have to sue you over an old debt. Take those words out unless you mean them."
  };
  var COURT = new RegExp("\\b(summons|summoned|subpoena|lawsuit|sued|suing|sue (me|us)|going to sue|file suit|filed (a )?suit|legal action|small claims|process server|" +
    "default judgment|judge?ment (was |is )?(against|entered)|got a judge?ment|garnish\\w*|levied|froze(n)? my|(got|was|were|been|being|am) served|served (me|with|papers)|" +
    "(they|company|collector|bank) filed a (case|complaint)|(case|complaint) (was )?(filed )?against (me|us)|notice to appear|hearing (on|date|notice)|file an answer|" +
    "to court|from (the |a )?court|court (papers|date|case|hearing|notice|order))\\b", "i");
  var NO_COURT = /\b(never|not) been (sued|served)\b|\bno (lawsuit|summons|court (papers|date|case))\b/gi;
  var DEBIT = new RegExp("\\b(debit|(checking|savings|bank) account|(bank|atm|check) card|(out of|from) my (checking|savings|bank)|zelle|venmo|cash ?app|wire transfer|" +
    "money (was |is )?(taken|gone|stolen))\\b", "i");
  var THEFT = new RegExp("\\b(id(entity)? (theft|thief|fraud)|stole my (identity|information|ssn|social)|stolen identity|my (identity|information|ssn|social( security number)?) (was |got |has been |is )?stolen|" +
    "(used?|using) my (name|identity|information|social|ssn)|(opened|took( out)?|got) (\\w+ ){0,4}(in|under|using|with) my name)\\b", "i");
  var NO_THEFT = /\b(not|isn[’']t|never had) (an? )?id(entity)? (theft|fraud)|\bstop using my name\b|\bI (opened|took out) (\w+ ){0,4}(in|under|with) my name\b/gi;
  var PAY = new RegExp("\\bI (do )?owe\\b(?! (them |you )?nothing)|\\bI([’']?ll| will| can| could| want to| promise to)( only| maybe)? (pay(?! nothing)|settle|make (a )?payments?|send ([^.\\n]{0,12} )?\\$|" +
    "send [^.\\n]{0,12}(payment|money|something))|\\bcan I pay\\b|\\bI (promise|admit|paid (part|some))\\b|\\bmade a (partial )?payment\\b|\\bset up (a )?payments?\\b|\\bpayment plan\\b|" +
    "\\b(willing|offer(ing)?|like|able|happy|ready|going|agreed?|plan(ning)?) to (pay|settle)\\b|\\boffering \\$|" +
    "\\$ ?[\\d,.]+ (weekly|monthly)\\b|\\b\\d[\\d,.]*( dollars| bucks)? (a|per|each|every) (week|month)\\b", "i");
  // "I never said I will pay" admits nothing, but "I never got a letter, but I can pay" does.
  var NO_PAY = /\b(never|didn[’']t|did not|don[’']t think|refuse to)\b((?!\bbut\b)[^.,\n])*|\b(say|says|said|claims?|think) (that )?I owe\b/gi;
  /* The names of all notes that apply, separated by a space, or "". */
  function stop(d) {
    var t = typed(d), found = [];
    if (d.type === "debt" && COURT.test(t.replace(NO_COURT, ""))) found.push("court");
    // "not a debit card" and "I pay this card from my bank account" are fine.
    if (d.type === "card" && DEBIT.test(t.replace(/\b(not|isn[’']t|don[’']t have) (a |my |from my )?(debit( card)?|(bank|checking) account)/gi, "")
      .replace(/\b(pa(y|id|ying) (my|the|this) ((credit )?card|bill|balance)|autopay)[^.\n]*/gi, "").split(/[.\n]/)
      .map(function (x) { return /\bcredit card\b/i.test(x) ? x.replace(/money (was |is )?(taken|gone|stolen)/gi, "") : x; }).join("\n"))) found.push("debit");
    if (THEFT.test(t.replace(NO_THEFT, ""))) found.push("theft");
    if (d.type === "debt" && PAY.test(d.details.join("\n").replace(NO_PAY, ""))) found.push("pay");
    return found.join(" ");
  }

  /* Real card numbers pass this check digit; most reference and phone numbers don't. */
  function cardNumber(s) {
    var sum = 0;
    s.replace(/\D/g, "").split("").reverse().forEach(function (c, i) { var n = +c * (i % 2 ? 2 : 1); sum += n > 9 ? n - 9 : n; });
    return sum % 10 === 0;
  }
  /* The whole number, or a card number with an expiry date or security code typed after it. */
  function hasCard(run) {
    var n = run.replace(/\D/g, ""), card = n.match(/^(3[47]\d{13}|(4|5[1-5]|2[2-7]|6)\d{14,15})/);
    return (n.length <= 19 && cardNumber(n)) || (!!card && cardNumber(card[0].slice(0, n[0] === "3" ? 15 : 16)));
  }

  function warnings(d) {
    var w = [], t = typed(d), s = stop(d);
    if (s) s.split(" ").forEach(function (k) { w.push(STOPS[k]); });
    if (/\b\d{3}[-. –]\d{2}[-. –]\d{4}\b/.test(t) || /\b(ssn|social( security)?)\b\D{0,20}\d{9}\b/i.test(t)) w.push("That looks like a Social Security number. Delete it here. If the letter needs it, write it on the paper by hand.");
    if ((t.match(/\b\d(?:[ .–-]{0,2}\d){12,}/g) || []).some(hasCard)) w.push("That looks like a full card number. Delete it here and write it on the paper by hand.");
    if (d.type === "debt") {
      if (/\b(IRS|tax(es)? debt|back taxes|student loans?)\b/i.test(t)) w.push("Tax debts and federal student loans have their own rules. Check irs.gov or studentaid.gov before you send this letter.");
    }
    if (d.type === "card" && d.reason === "cancelled" && !d.details.length) w.push("In part 4, add the date you cancelled and how. Enclose a copy of the proof if you have it.");
    if (d.type === "card" && /\b(broken|defective|(poor|bad) quality|damaged|not as described)\b/i.test(d.details.join("\n"))) {
      w.push("A complaint about the quality of something you accepted is usually not a billing error. Ask the seller for a refund in writing first; other rules may still let you hold the card company responsible.");
    }
    if (d.enclosures.some(function (o) { return !o.attach; })) w.push("You named a document but didn't tick \"I will enclose a copy\", so the letter doesn't list it.");
    if (d.type === "card" && d.reason !== "twice" && /\d\D*( and |&)/i.test(d.chargeDate)) w.push("That looks like more than one charge. Write one letter for each: the 60 days count separately.");
    if (d.items.some(function (o) { var x = o.company + " " + o.wrong; return o.fix === "correct" && /\b(medical|hospital|clinic|doctor)\b/i.test(x) && /\bpaid\b/i.test(x); })) {
      w.push("A medical bill in collections that you already paid? The three bureaus have said they take these off reports. Choose \"Remove it\".");
    }
    if (d.items.some(function (o) { return o.fix === "correct" && !o.should; })) w.push("Say what the corrected item should show.");
    return w;
  }

  var api = { TYPES: TYPES, REASONS: REASONS, FIXES: FIXES, BUREAUS: BUREAUS, PLACEHOLDERS: P, STOPS: STOPS, InputError: InputError,
    normalize: normalize, lines: lines, render: render, warnings: warnings, stop: stop, missing: missing };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LetterCore = api;
})(this);
