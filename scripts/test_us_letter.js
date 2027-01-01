// Tests for the US letter program and its form. No model, no dependencies.
//   node --test scripts/test_us_letter.js
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const core = require("./us_letter_form/letter.js");
const { findBrowser, openBrowser, sleep, TEST_LIMIT } = require("./headless_browser.js");

const ROOT = path.resolve(__dirname, "..");
const FORM = path.join(ROOT, "skills", "us-debt-credit-letter", "assets", "us-letter-form.html");
const WEB = path.join(ROOT, "docs", "us", "letters", "index.html");

// Made-up people, companies and numbers.
const ME = { name: "Jordan Example", address: "12 Sample St\nSpringfield, IL 62701", date: "January 4, 2027" };
const DEBT = { ...ME, type: "debt", to: "Sample Recovery LLC", toAddress: "PO Box 1\nDayton, OH 45401", ref: "SR-778", theirDate: "December 20, 2026",
  creditor: "Example Bank", amount: "$1,840.00", reason: "unknown", details: ["I never had an account with Example Bank."], noWork: true, mailOnly: true,
  enclosures: [{ name: "Copy of your letter", attach: true }, { name: "Pay stub", attach: false }] };
const CREDIT = { ...ME, type: "credit", to: "Experian", toAddress: core.BUREAUS.Experian, ref: "RPT-55",
  items: [{ company: "Example Card Co", last4: "4321", wrong: "Paid in full in May. The report shows a balance.", fix: "correct", should: "Balance $0, paid" },
    { company: "Sample Recovery LLC", last4: "", wrong: "This account is not mine.", fix: "remove", should: "ignored" }] };
const CARD = { ...ME, type: "card", to: "Example Bank", toAddress: "PO Box 9\nOmaha, NE 68101", last4: "9876", statementDate: "December 12, 2026",
  merchant: "FIT GYM 0042", chargeDate: "December 1, 2026", amount: "$59.99", reason: "twice", details: ["I made one purchase that day."] };

const out = (x) => core.render(core.normalize(x));
const warn = (x) => core.warnings(core.normalize(x)).join("\n");

test("what the user typed appears word for word, and each letter asks for the right thing", () => {
  const debt = out(DEBT);
  for (const s of [DEBT.name, DEBT.address, DEBT.date, DEBT.to, DEBT.toAddress, DEBT.ref, DEBT.theirDate, DEBT.creditor, DEBT.amount, DEBT.details[0],
    "I dispute this debt.", "1692g(b)", "original creditor", "itemization", "Calls at work are inconvenient", "Do not call, text or email me",
    "not an acknowledgment that I owe", "Enclosures (copies):\n1. Copy of your letter\n"]) assert.ok(debt.includes(s), "debt: " + s);
  assert.ok(!debt.includes("Pay stub"), "a document without a tick isn't listed");
  assert.ok(!/own the debt/i.test(debt), "the law doesn't promise proof of ownership");
  const credit = out(CREDIT);
  for (const s of ["1. Example Card Co, account ending in 4321\nWhat is wrong: Paid in full in May.", "It should say: Balance $0, paid", "2. Sample Recovery LLC\n",
    "Please remove this item", "1681i", "Social Security number: [Write by hand]", "P.O. Box 4500"]) assert.ok(credit.includes(s), "credit: " + s);
  assert.ok(!credit.includes("ignored"));
  assert.equal(credit.split("Experian").length, 2, "the bureau's name isn't printed twice");
  const card = out(CARD);
  for (const s of ["Billing error notice", "(ends in 9876)", "statement dated December 12, 2026", "Charge: FIT GYM 0042", "Amount I dispute: $59.99",
    "charged more than once", "§ 1666", "1026.13"]) assert.ok(card.includes(s), "card: " + s);
});

test("every choice puts its own fixed sentence in the letter, and each bureau has its own address", () => {
  const debt = { unknown: "I dispute this debt. I do not recognize it.", notmine: "I dispute this debt. I do not owe it.", amount: "I dispute the amount of this debt." };
  const card = { notme: "I did not make or authorize this charge.", twice: "I was charged more than once for the same purchase.", wrong: "The amount charged is wrong.",
    cancelled: "I cancelled with this seller before this charge was made. I did not authorize the charge.", missing: "The goods or services I paid for were not delivered.",
    refund: "A refund or credit the seller issued is not on my statement.", other: core.PLACEHOLDERS.wrong };
  const fix = { remove: "Please remove this item from my file.", correct: "Please correct this item.", notmine: "This account is not mine. Please remove it from my file." };
  assert.deepEqual([core.REASONS.debt, core.REASONS.card, core.FIXES].map((x) => Object.keys(x).sort()), [debt, card, fix].map((x) => Object.keys(x).sort()));
  for (const k in debt) assert.ok(out({ type: "debt", reason: k }).includes("\n" + debt[k] + "\n"), k);
  for (const k in card) assert.ok(out({ type: "card", reason: k }).includes("\n" + card[k] + "\n"), k);
  for (const k in fix) assert.ok(out({ type: "credit", items: [{ company: "x", fix: k }] }).includes("\n" + fix[k] + "\n"), k);
  assert.match(out({ reason: "amount" }), /this debt, or at least the part I dispute, until you send me verification/);
  assert.match(out({ reason: "unknown" }), /Please stop collecting this debt until you send me verification of it, as 15 U\.S\.C\. § 1692g\(b\) requires for a written dispute made within the validation period\./);
  assert.deepEqual(core.BUREAUS, { Equifax: "Equifax Information Services LLC\nP.O. Box 740256\nAtlanta, GA 30374-0256", Experian: "Experian\nP.O. Box 4500\nAllen, TX 75013",
    TransUnion: "TransUnion Consumer Solutions\nP.O. Box 2000\nChester, PA 19016-2000" });
  assert.ok(out({ type: "credit", to: "Experian", toAddress: "P.O. Box 1\nAllen, TX" }).includes("\nExperian\nP.O. Box 1\n"), "a changed address keeps the bureau's name");
  assert.ok(out({ type: "card", chargeDate: "May 2" }).includes("Date of the charge: May 2"));
  assert.ok(!out({ type: "credit", items: [{ company: "x", fix: "notmine" }] }).includes(core.PLACEHOLDERS.wrong));
});

test("a letter without its main choice can't be approved", () => {
  const missing = (x) => core.missing(core.normalize(x));
  for (const x of [{ type: "debt" }, { type: "card" }, { type: "credit" }, { type: "card", reason: "other" }, { type: "credit", items: [{ company: "x", wrong: "y" }] },
    { type: "credit", items: [{ wrong: "y", fix: "remove" }] }, { type: "credit", items: [{ company: "x", fix: "remove" }] }]) assert.notEqual(missing(x), "", JSON.stringify(x));
  for (const x of [DEBT, CREDIT, CARD, { type: "card", reason: "other", details: ["y"] }, { type: "credit", items: [{ company: "x", fix: "notmine" }] }]) assert.equal(missing(x), "");
});

test("nothing is invented: an empty letter has blanks, and no digit except the law and list numbers", () => {
  for (const type of ["debt", "credit", "card"]) {
    const text = out({ type });
    for (const p of [core.PLACEHOLDERS.name, core.PLACEHOLDERS.address, core.PLACEHOLDERS.date, core.PLACEHOLDERS.to[type], core.PLACEHOLDERS.signature]) assert.ok(text.includes(p), type + p);
    const rest = text.replace(/15 U\.S\.C\. § \d+\w*(\(\w+\))*/g, "").replace(/12 CFR § [\d.]+/g, "").replace(/^\d\. /gm, "");
    assert.doesNotMatch(rest, /\d/, type);
    assert.doesNotMatch(rest, /\$|January|December/, type);
    assert.equal(warn({ type }), "", type + ": an empty form gives no warnings");
  }
});

test("fields of another letter never leak in", () => {
  const all = { ...CARD, ...CREDIT, ...DEBT };
  assert.equal(out({ ...all, type: "debt" }), out(DEBT));
  const credit = out({ ...all, type: "credit", to: "Experian", toAddress: core.BUREAUS.Experian });
  for (const s of ["Example Bank", "$1,840", "FIT GYM", "Calls at work", "9876"]) assert.ok(!credit.includes(s), s);
  const card = out({ ...all, type: "card", reason: "wrong", noWork: true });
  for (const s of ["SR-778", "Calls at work", "Experian", "4321"]) assert.ok(!card.includes(s), s);
});

test("unknown fields and wrong types are refused", () => {
  for (const bad of [null, [], "x", { type: "tax" }, { ssn: "1" }, { name: 5 }, { details: "x" }, { details: [1] }, { items: [{ x: "1" }], type: "credit" },
    { type: "debt", reason: "twice" }, { type: "credit", items: [{ fix: "burn" }] }, { enclosures: [{ name: "x", attach: "yes" }] }, { noWork: "yes" }]) {
    assert.throws(() => core.normalize(bad), core.InputError, JSON.stringify(bad));
  }
});

test("stop notes: court papers, debit cards, identity theft; ordinary words don't trigger them", () => {
  const stop = (x) => core.stop(core.normalize(x));
  const each = (type, want, list) => { for (const t of list) assert.equal(stop({ type, details: [t] }), want, t); };
  each("debt", "court", ["I got a summons", "I got a subpoena", "There is a lawsuit", "They sued me", "court date is Friday", "they garnished my wages", "they might take me to court",
    "I got papers from the court", "I got served papers", "I was served with papers", "They threatened to sue me", "They said legal action", "A judgment was entered against me",
    "My bank account was levied", "Small claims notice", "A process server came to my door", "I have been summoned", "They filed a case against me",
    "I received a complaint filed against me", "I have a hearing on Monday", "I got a notice to appear", "They got a judgment", "They're going to sue",
    "They froze my bank account", "I need to file an answer by Friday"]);
  each("debt", "", ["I have never been sued", "No lawsuit has been filed", "I filed a complaint with the CFPB"]);
  each("card", "debit", ["my debit card", "sent by Zelle", "sent by Venmo", "from my checking account", "Money was taken from my account", "The charge came out of my checking",
    "They took the money from my savings account", "I used my bank card", "It was my ATM card", "It was taken from my bank", "This was on my check card"]);
  each("card", "", ["It was charged to my card, not debit", "I used my credit card, not a debit card", "I pay my card from my checking account", "I don't have a debit card", "Autopay is from my checking account"]);
  each("debt", "theft", ["This is identity theft", "It is a stolen identity", "I am a victim of ID theft", "My identity was stolen", "Someone opened a loan in my name", "Somebody opened this account under my name", "Somebody used my name", "Someone opened a credit card in my name",
    "Someone took out a loan in my name", "They took this loan with my name", "My identity has been stolen", "My SSN was stolen"]);
  each("debt", "", ["This is not identity theft, just a mistake", "I owe nothing", "This is not my debt", "I never said I will pay", "I will send copies", "I paid this in full in May",
    "I never had identity theft", "Please stop using my name in your calls", "I opened this account in my name years ago",
    "They say I owe $500", "I don't think I owe this", "I will pay nothing", "I refuse to agree to a payment plan"]);
  each("debt", "pay", ["I owe some of it", "I'll pay next month", "I’ll pay", "I can send $50 a month", "I will send a payment", "I want to settle", "I admit the debt", "I am willing to pay $50", "I could do $50 monthly", "I can maybe do $50 a month", "I am offering $50", "I would like to pay $50",
    "I can do 50 a month", "Can I pay 50 a month?", "I'm going to pay it", "I want to set up payments of 50 dollars", "50 dollars a month is possible", "I can only pay $20",
    "I will make payments", "I agree to pay", "I plan to pay", "I made a payment in March", "I paid some of it last month", "I never got the letter but I can pay $50"]);
  for (const t of ["I got a summons", "I can pay $50 a month"]) assert.equal(stop({ type: "card", details: [t] }), "", "a note about a debt stays with the debt letter");
  assert.equal(stop({ type: "debt", details: ["They mention legal action. I can pay $50 a month."] }), "court pay", "both notes show");
  assert.equal(core.warnings(core.normalize({ type: "debt", details: ["They mention legal action. I can pay $50 a month."] })).length, 2);
  each("card", "", ["The money was taken from my credit card"]);
  assert.equal(stop({ type: "credit", items: [{ wrong: "Someone opened it in my name" }] }), "theft");
  for (const x of [DEBT, CREDIT, CARD, { type: "debt", details: ["I paid this in 2024 at the store on Court Street."] }]) assert.equal(stop(x), "");
});

test("warnings: private numbers, words that admit the debt, quality complaints", () => {
  for (const t of ["123-45-6789", "123 45 6789", "123.45.6789", "SSN 123456789"]) assert.match(warn({ details: [t] }), /Social Security/, t);
  assert.equal(warn({ ref: "123456789" }), "", "a reference number isn't a Social Security number");
  assert.equal(warn({ ref: "1234567890123" }), "", "a long reference number isn't a card number");
  assert.match(warn({ details: ["My student loan"] }), /own rules/);
  assert.match(warn({ type: "card", reason: "cancelled" }), /date you cancelled/);
  assert.match(warn({ type: "card", details: ["card 4111 1111 1111 1111"] }), /full card number/);
  assert.match(out({ type: "card", last4: "4111 1111 1111 1234" }), /\(ends in 1234\)/);
  assert.match(out({ type: "credit", items: [{ company: "x", last4: "99123456" }] }), /ending in 3456\n/);
  for (const [typed, want] of [["1234 (exp 05/27)", "1234"], ["4111 1111 1111 1111 exp 12/28", "1111"], ["54321", "4321"]]) assert.match(out({ type: "card", last4: typed }), new RegExp("\\(ends in " + want + "\\)"));
  for (const t of ["4111 1111 1111 1111 12/28", "4111-1111-1111-1111 123", "4111.1111.1111.1111", "4111  1111  1111  1111", "4111–1111–1111–1111", "3782 822463 10005"]) assert.match(warn({ type: "card", details: [t] }), /full card number/, t);
  assert.match(warn({ details: ["The IRS says so"] }), /own rules/);
  assert.match(warn({ type: "card", chargeDate: "October 1 and November 1" }), /more than one charge/);
  assert.equal(warn({ type: "card", reason: "twice", chargeDate: "October 1 and October 2" }), "");
  assert.match(warn({ type: "credit", items: [{ company: "City Hospital", wrong: "I paid it", fix: "correct", should: "Paid" }] }), /paid medical|medical bill/i);
  assert.ok(out({ amount: "$75" }).includes("\nAmount you say I owe: $75\n"), "the amount is printed without a creditor too");
  for (const type of ["debt", "credit", "card"]) assert.equal(core.lines(core.normalize({ type })).filter((l) => l.a === "end").length, 6, "the last paragraph stays with the signature");
  assert.match(warn({ details: ["I owe some of it"] }), /agree that you owe/);
  assert.match(warn({ type: "card", details: ["The lamp arrived broken"] }), /not a billing error/);
  assert.match(warn({ type: "credit", items: [{ company: "x", fix: "correct" }] }), /corrected item should show/);
  assert.match(warn(DEBT), /^You named a document but didn't tick/);
  for (const x of [{ ...DEBT, enclosures: [] }, CREDIT, CARD]) assert.equal(warn(x), "");
});

test("odd text stays text: HTML, hidden direction marks, very long input", () => {
  const evil = "<img src=x onerror=alert(1)>";
  assert.ok(out({ details: [evil] }).includes(evil));
  assert.ok(out({ details: ["ab\u202Ecd"] }).includes("abcd"));
  const long = "word ".repeat(20000).trim();
  assert.ok(out({ details: [long] }).includes(long));
  const start = Date.now();
  for (const t of ["a ".repeat(50000), "a" + " ".repeat(100000) + "a"]) for (const type of ["debt", "card"]) warn({ type, details: [t] });
  assert.ok(Date.now() - start < 5000, "very long text doesn't freeze the page: " + (Date.now() - start) + " ms");
});

test("both built copies are safe: no storage, no network, no user text as HTML, links only in the web copy", () => {
  for (const file of [FORM, WEB]) {
    const html = fs.readFileSync(file, "utf8");
    for (const banned of ["fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "localStorage", "sessionStorage", "indexedDB", "document.cookie",
      "innerHTML", "outerHTML", "insertAdjacentHTML", "document.write", "eval(", "new Function", "@import", "url(", "window.open", "@@"]) assert.ok(!html.includes(banned), banned);
    assert.match(html, /default-src 'none'; [^"]*form-action 'none'; base-uri 'none'/);
    assert.ok(!/<[^>]*\son[a-z]+\s*=/i.test(html.replace(/<script>[\s\S]*?<\/script>/g, "")), "inline event handler");
    assert.match(html, /No lawyer has reviewed this form/i);
    assert.match(html, /<html lang="en">/);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, "an id is used twice");
    for (const m of html.matchAll(/<label for="([^"]+)"/g)) assert.ok(ids.includes(m[1]), "label without a field: " + m[1]);
  }
  const offline = fs.readFileSync(FORM, "utf8"), web = fs.readFileSync(WEB, "utf8");
  assert.ok(!/https?:\/\//.test(offline), "the offline copy has no web address");
  const part = (h, a, b) => h.slice(h.indexOf(a), h.lastIndexOf(b));
  assert.equal(part(web, "<main", "</main>"), part(offline, "<main", "</main>"));
  assert.equal(part(web, "<script>", "</body>"), part(offline, "<script>", "</body>"));
  assert.deepEqual(web.match(/<a [^>]*href="(?!#)[^>]*>/g).filter((a) => !a.includes('target="_blank" rel="noopener')), []);
  assert.ok(!web.includes("doesn't use the internet"));
});

test("the help pages show the letter the form writes, open the right form and are in the sitemap", () => {
  const { PAGES, build } = require("./build_us_pages.js");
  const sitemap = fs.readFileSync(path.join(ROOT, "docs", "sitemap.xml"), "utf8"), home = fs.readFileSync(path.join(ROOT, "docs", "index.html"), "utf8");
  const plain = (h) => h.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  build().forEach(([file, html], i) => {
    const p = PAGES[i], d = core.normalize(p.letter);
    assert.equal(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n"), html, p.dir + " is out of date");
    assert.equal(core.missing(d) + core.stop(d) + core.warnings(d).join(""), "", p.dir + ": the sample letter is complete");
    assert.equal(plain(html.match(/<pre class="letter">([\s\S]*?)<\/pre>/)[1]), core.render(d).trimEnd());
    assert.ok(html.includes(`href="../letters/#${p.hash}"`) && d.type === p.hash);
    assert.ok(sitemap.includes(`/us/${p.dir}/</loc>`) && home.includes(`href="us/${p.dir}/"`), p.dir);
    assert.ok(p.title.length <= 60 && p.description.length <= 160, p.dir + ": " + p.title.length + "/" + p.description.length);
    assert.match(html, /No lawyer has reviewed it/);
  });
});

const exe = findBrowser();
test("real browser: preview equals the program, approval, stop tick, switching letters, printing, no requests",
  { skip: exe || process.env.CI ? false : "no Chrome or Edge found", timeout: TEST_LIMIT }, async () => {
    assert.ok(exe, "no Chrome or Edge found (set CHROME_PATH)");
    const b = await openBrowser(exe);
    try {
      await b.send("Network.enable");
      await b.send("Page.enable");
      await b.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
      const fill = `((d) => {
        const $ = (id) => document.getElementById(id);
        const set = (n, v) => { n.value = v || ""; n.dispatchEvent(new Event("input", { bubbles: true })); n.dispatchEvent(new Event("change", { bubbles: true })); };
        document.querySelector("input[name=type][value=" + d.type + "]").click();
        if (d.type === "credit") set($("bureau"), d.to); else { set($("to"), d.to); set($("toAddress"), d.toAddress); }
        for (const k of ["name", "address", "date", "theirDate", "creditor", "last4", "statementDate", "merchant", "chargeDate"]) set($(k), d[k]);
        if (d.type !== "credit") { set($("amount-" + d.type), d.amount); set($("reason-" + d.type), d.reason); }
        if (d.type !== "card") set($("ref-" + d.type), d.ref);
        const rows = (list, btn, values, put) => { while ($(list).children.length < values.length) $(btn).click(); values.forEach((v, i) => put($(list).children[i], v)); };
        rows("details", "detail-add", d.details || [""], (r, v) => set(r.querySelector("textarea"), v));
        rows("items", "item-add", d.items || [], (r, v) => { for (const k in v) set(r.querySelector("[data-key=" + k + "]"), v[k]); });
        rows("enclosures", "enclosure-add", d.enclosures || [], (r, v) => { set(r.querySelector(".doc"), v.name); if (r.querySelector(".attach").checked !== v.attach) r.querySelector(".attach").click(); });
        for (const k of ["noWork", "mailOnly"]) if ($(k).checked !== !!d[k]) $(k).click();
      })`;
      const load = async (file, hash = "") => {
        await b.send("Page.navigate", { url: "file:///" + file.replace(/\\/g, "/").replace(/^\//, "") + hash });
        for (let i = 0; i < 50; i++) {
          if (await b.evaluate("document.readyState === 'complete' && !!window.LetterCore && !!document.querySelector('#preview .l')").catch(() => false)) return;
          await sleep(100);
        }
        throw new Error("the form didn't load: " + file);
      };
      const state = () => b.evaluate("[document.getElementById('ok').checked, document.getElementById('copy').disabled, document.getElementById('print').disabled]");
      const click = (id) => b.evaluate(`document.getElementById("${id}").click()`);
      const pages = async () => Buffer.from((await b.send("Page.printToPDF", { preferCSSPageSize: true })).result.data, "base64").toString("latin1").match(/\/Type\s*\/Page\b/g).length;
      // Links from the website open the right letter; anything else opens the first one.
      for (const [hash, want] of [["#credit", "credit"], ["#card", "card"], ["#constructor", "debt"], ["", "debt"]]) {
        await b.send("Page.navigate", { url: "about:blank" });
        // Asking for the next page before this one has opened can leave Chrome without an answer.
        for (let i = 0; i < 50 && !(await b.evaluate("location.href === 'about:blank' && document.readyState === 'complete'").catch(() => false)); i++) await sleep(50);
        await sleep(200);
        await load(WEB, hash);
        assert.deepEqual(await b.evaluate("[document.querySelector('input[name=type]:checked').value, scrollY]"), [want, 0], hash);
      }
      for (const file of [FORM, WEB]) {
        for (const d of [DEBT, CREDIT, CARD]) {
          await load(file); // a fresh page for each letter
          await b.evaluate(fill + "(" + JSON.stringify(d) + ")");
          const shown = await b.evaluate("Array.from(document.querySelectorAll('#preview .l')).map((n) => ({ t: n.textContent, a: n.className.slice(2) }))");
          assert.deepEqual(shown, core.lines(core.normalize(d)), d.type);
          assert.equal(await b.evaluate("document.documentElement.scrollWidth <= 360"), true, d.type + ": the page is wider than a phone");
          await b.send("Emulation.setDeviceMetricsOverride", { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
          assert.equal(await b.evaluate("document.documentElement.scrollWidth <= 320"), true, d.type + ": the page is wider than a small phone");
          await b.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
          assert.deepEqual(await state(), [false, true, true]);
          await click("ok");
          assert.deepEqual(await state(), [true, false, false]);
          assert.equal(await pages(), 1, d.type + ": one printed page");
          await b.evaluate("(() => { const n = document.getElementById('name'); n.value += 'x'; n.dispatchEvent(new Event('input', { bubbles: true })); })()");
          assert.deepEqual(await state(), [false, true, true], "a change cancels the approval");
        }
      }
      // Without its main choice the letter can't be approved, and the user hears why.
      await load(FORM);
      await click("ok");
      assert.deepEqual(await state(), [false, true, true]);
      assert.match(await b.evaluate("document.getElementById('status').textContent"), /Choose what is wrong/);
      // [Brackets] the user typed are printed; only the form's own blanks become empty lines.
      await b.evaluate(fill + "(" + JSON.stringify({ ...DEBT, details: ["I paid [$500] in May"] }) + ")");
      assert.deepEqual(await b.evaluate("Array.from(document.querySelectorAll('#preview .blank')).map((n) => n.textContent)"), [core.PLACEHOLDERS.signature]);
      // Removing a row keeps the keyboard user in place.
      await b.evaluate("document.querySelector('#details .row-head button').click()");
      assert.equal(await b.evaluate("document.activeElement.id"), "detail-add");
      // A letter that needs two pages never has a page with only the signature.
      for (const n of [5, 6, 7, 8, 9]) {
        await load(FORM);
        await b.evaluate(fill + "(" + JSON.stringify({ ...CREDIT, items: Array(n).fill(CREDIT.items[1]) }) + ")");
        await b.send("Emulation.setEmulatedMedia", { media: "print" });
        assert.equal(await b.evaluate("Array.from(document.querySelectorAll('#preview .end')).every((x) => getComputedStyle(x).breakBefore === 'avoid')"), true);
        await b.send("Emulation.setEmulatedMedia", { media: "" });
      }
      // A stop note needs its own tick.
      await load(FORM);
      await b.evaluate(fill + "(" + JSON.stringify(CARD) + ")");
      await b.evaluate("(() => { const n = document.querySelector('#details textarea'); n.value = 'It was my debit card'; n.dispatchEvent(new Event('input', { bubbles: true })); })()");
      await click("ok");
      assert.deepEqual(await state(), [false, true, true]);
      await click("stop-ok");
      await click("ok");
      assert.deepEqual(await state(), [true, false, false]);
      // The recipient doesn't follow the user to another letter, and only its own fields show.
      await b.evaluate("document.querySelector('input[name=type][value=credit]').click()");
      assert.deepEqual(await b.evaluate("['to', 'toAddress'].map((i) => document.getElementById(i).value)"), ["", ""]);
      assert.deepEqual(await b.evaluate("['bureau', 'last4', 'ref-debt', 'noWork'].map((i) => document.getElementById(i).offsetHeight > 0)"), [true, false, false, false]);
      assert.deepEqual(await state(), [false, true, true]);
      // Back restores the page from the browser's cache: it must come back empty.
      await b.evaluate("window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))");
      assert.equal(await b.evaluate("Array.from(document.querySelectorAll('input[type=text], textarea')).map((n) => n.value).join('')"), "");
      const requests = b.events.filter((e) => e.method === "Network.requestWillBeSent").map((e) => e.params.request.url);
      assert.deepEqual(requests.filter((u) => !u.startsWith("file:")), [], "unexpected requests");
    } finally {
      await b.close();
    }
  });
