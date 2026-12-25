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
      twice: ["I was charged twice", "I was charged more than once for the same purchase."],
      wrong: ["The amount is wrong", "The amount charged is wrong."],
      missing: ["I paid but never got it", "The goods or services I paid for were not delivered."],
      refund: ["The seller gave a refund, but it isn't on my statement", "A refund or credit the seller issued is not on my statement."],
      other: ["Something else (explain below)", ""]
    }
  };
  var FIXES = {
    remove: ["Remove it", "Please remove this item from my file."],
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
    to: { debt: "[Collection agency name]", credit: "[Credit bureau]", card: "[Card issuer name]" },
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
    return String(value).normalize("NFC").replace(/\r\n?/g, "\n").replace(INVISIBLE, "").replace(/[ \t]+$/gm, "").trim();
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
    if (d.reason && !has(REASONS[type], d.reason)) throw new InputError("Unknown reason: " + d.reason);
    d.details = list(input, "details").map(function (x, i) {
      if (typeof x !== "string") throw new InputError("details[" + i + "] must be text");
      return clean(x);
    }).filter(Boolean);
    if (type === "credit") d.details = [];
    d.items = type !== "credit" ? [] : objects(input, "items", ["company", "last4", "wrong", "fix", "should"]).map(function (p) {
      var o = {};
      ["company", "last4", "wrong", "fix", "should"].forEach(function (k) { o[k] = text(p[0], k, p[1]); });
      if (o.fix && !has(FIXES, o.fix)) throw new InputError(p[1] + "fix must be remove or correct");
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
    // A bureau's address already starts with its name.
    if (d.type !== "credit" || !d.toAddress) add(d.to || P.to[d.type]);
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
      para("Please stop collecting this debt until you send me verification of it, as 15 U.S.C. § 1692g(b) requires for a written dispute made within the validation period.");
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
        add("What is wrong: " + (o.wrong || P.wrong));
        para(o.fix ? FIXES[o.fix][1] + (o.should ? " It should say: " + o.should : "") : P.fix);
      });
      para("Please investigate, correct or delete what is inaccurate, incomplete or cannot be verified, and send me the results in writing, as 15 U.S.C. § 1681i requires.");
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
    para("Sincerely,");
    para(P.signature);
    add(d.name || P.name);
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

  /* Situations where this letter is the wrong first step. The form asks for an extra tick. */
  var STOPS = {
    court: "Stop: did you get court papers? A letter to the collector does not answer a lawsuit. You must answer the court by the date on the papers, or you can lose automatically. Call the court clerk (find the number yourself, not on the letter) and legal aid today: lawhelp.org.",
    debit: "Stop: is this a debit card or bank account? This letter is for credit cards. Call your bank now, at the number on your card: the longer you wait, the more you can lose. Then confirm it in writing.",
    theft: "Stop: did someone use your identity? Start at IdentityTheft.gov, the federal site. It is free, and its report gives you stronger rights than this letter alone."
  };
  function stop(d) {
    var t = typed(d);
    if (d.type === "debt" && /\b(summons|lawsuit|sued|suing|court (papers|date|case|hearing)|garnish\w*|default judgment)\b/i.test(t)) return "court";
    if (d.type === "card" && /\b(debit|checking account|bank account|zelle|venmo|cash ?app|wire transfer)\b/i.test(t)) return "debit";
    if (/\b(identity (theft|thief)|stole my identity|stolen identity|opened (it |this |an account )?in my name)\b/i.test(t)) return "theft";
    return "";
  }

  function warnings(d) {
    var w = [], t = typed(d), s = stop(d);
    if (s) w.push(STOPS[s]);
    if (/\b\d{3}[- ]\d{2}[- ]\d{4}\b/.test(t)) w.push("That looks like a Social Security number. Delete it here. If the letter needs it, write it on the paper by hand.");
    if (/\b\d(?:[ -]?\d){12,18}\b/.test(t)) w.push("That looks like a full card number. Delete it here and write it on the paper by hand.");
    if ([d.last4].concat(d.items.map(function (o) { return o.last4; })).some(function (n) { return n.replace(/\D/g, "").length > 4; })) {
      w.push("Type only the last 4 digits of the account number.");
    }
    if (d.type === "debt") {
      if (/\b(I (do )?owe|I[’']?ll pay|I will pay|I can pay|I promise|payment plan|my debt)\b/i.test(d.details.join("\n"))) {
        w.push("Your own words may read as if you agree that you owe the debt or promise to pay. In some states that can matter for an old debt. Take them out unless you mean it.");
      }
      if (/\b(IRS|tax(es)? debt|back taxes|student loans?)\b/i.test(t)) w.push("Tax debts and federal student loans have their own rules. Check irs.gov or studentaid.gov before you send this letter.");
    }
    if (d.type === "card" && /\b(broken|defective|(poor|bad) quality|damaged|not as described)\b/i.test(d.details.join("\n"))) {
      w.push("A complaint about the quality of something you accepted is usually not a billing error. Ask the seller for a refund in writing first; other rules may still let you hold the card company responsible.");
    }
    if (d.items.some(function (o) { return o.fix === "correct" && !o.should; })) w.push("Say what the corrected item should show.");
    return w;
  }

  var api = { TYPES: TYPES, REASONS: REASONS, FIXES: FIXES, BUREAUS: BUREAUS, PLACEHOLDERS: P, STOPS: STOPS, InputError: InputError,
    normalize: normalize, lines: lines, render: render, warnings: warnings, stop: stop };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LetterCore = api;
})(this);
