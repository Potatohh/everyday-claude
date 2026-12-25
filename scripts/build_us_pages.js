#!/usr/bin/env node
/* Build the three US help pages of the website, each with a sample letter.
 *
 *   node scripts/build_us_pages.js           write the pages
 *   node scripts/build_us_pages.js --check   fail if a page is out of date
 *
 * The sample letters are printed by the form's own program (scripts/us_letter_form/letter.js), so a
 * page can't show a letter the form no longer writes. Edit this file, not the pages. No dependencies.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const core = require("./us_letter_form/letter.js");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://potatohh.github.io/everyday-claude/";
const REPO = "https://github.com/Potatohh/everyday-claude";
// The day the rules on these pages were last compared with the official texts.
const CHECKED = "December 25, 2026";

// Made-up person, companies and numbers.
const ME = { name: "Jordan Example", address: "12 Sample Street\nSpringfield, IL 62701", date: "January 4, 2027" };
const LII = "https://www.law.cornell.edu/";

const PAGES = [
  {
    dir: "debt-collector-dispute-letter", hash: "debt",
    title: "Debt collector dispute letter (US): free sample and form",
    description: "How to dispute a debt with a collector in writing: what to do first, the date that matters, a sample letter, and a free form that writes yours.",
    h1: "Dispute a debt with a debt collector",
    lead: "A collector wrote or called about a debt you don't recognize, don't owe, or that is for more than you owe. Dispute it in writing, and don't pay anything yet.",
    urgent: "<strong>Got court papers?</strong> A letter to the collector doesn't answer a lawsuit. Answer the court, or appear, by the date on the papers, or you can lose automatically. Free legal help: <a href=\"https://www.lawhelp.org/\">lawhelp.org</a>.",
    scope: "This letter is for a <strong>collection company</strong>, not for the store, bank or hospital you first dealt with. It is for personal and household debts: these rules don't cover business debts.",
    steps: [
      ["Check that the collector is real", "Don't give bank, card or Social Security numbers to someone who calls you. Ask for the written notice first. A letter alone doesn't prove they're real: ask the original creditor, at a number you find yourself, who has the debt. Already gave your bank or card details? Call your bank now."],
      ["Find the last day to dispute", "The collector's notice shows it. If they get your written dispute by then, they must stop collecting until they send you verification: information that backs up the debt."],
      ["Send the letter by certified mail", "Ask for a return receipt. It proves when they got the letter. Keep a copy of everything."],
      ["Don't pay or promise anything on an old debt", "In some states even a small payment, or a promise to pay, restarts the time they have to sue you. Get advice first."],
    ],
    letter: { ...ME, type: "debt", to: "Sample Recovery LLC", toAddress: "PO Box 100\nDayton, OH 45401", ref: "SR-7781", theirDate: "December 20, 2026",
      creditor: "Example Bank", amount: "$1,840.00", reason: "unknown", details: ["I never had an account with Example Bank."], noWork: true },
    faq: [
      ["What if the last day has passed?", "You can still send the letter, but the collector doesn't have to stop collecting or send you verification."],
      ["Does the letter cancel the debt?", "No. If the collector sends verification, it can start collecting again."],
      ["Is it a medical bill?", "Also ask the hospital for its financial assistance application, and for an itemized bill."],
      ["What if another company bought my debt?", "The federal rules don't cover every company that buys debts. You can still send the letter."],
      ["Can I make them stop calling me at work?", "Yes. Tell them that calls at work are inconvenient for you. The form can add that sentence."],
    ],
    sources: [["15 U.S.C. § 1692g: disputing a debt", LII + "uscode/text/15/1692g"], ["12 CFR § 1006.34: what the notice must show", LII + "cfr/text/12/1006.34"],
      ["FTC: Debt collection FAQs", "https://consumer.ftc.gov/articles/debt-collection-faqs"],
      ["CFPB: what to do when a debt collector contacts you, with its own sample letters", "https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-when-a-debt-collector-contacts-me-en-1695/"]],
  },
  {
    dir: "credit-report-dispute-letter", hash: "credit",
    title: "Credit report dispute letter (US): free sample and form",
    description: "How to dispute a mistake on your credit report with Equifax, Experian or TransUnion: steps, mailing addresses, a sample letter and a free form.",
    h1: "Dispute a mistake on your credit report",
    lead: "Something on your report is wrong or isn't yours. Write to each credit bureau whose report shows the mistake. It's free, and you don't need a credit repair company.",
    urgent: "<strong>Did someone use your identity?</strong> Start at <a href=\"https://www.identitytheft.gov/\">IdentityTheft.gov</a> instead. It's free, and its report gives you stronger rights than this letter alone.",
    steps: [
      ["Get your reports", "They're free at <a href=\"https://www.annualcreditreport.com/\">annualcreditreport.com</a>. Check all three: a mistake can be on one report and not on another."],
      ["Write one letter for each bureau", "For every mistake, say which company it's from, what is wrong, and whether it should be removed or corrected."],
      ["Add copies, not originals", "Bureaus usually ask for a copy of your ID and something that shows your address, plus proof of the mistake. Experian and TransUnion also ask for their own dispute form with the letter: the FTC page under Sources links to both."],
      ["Send it by certified mail and wait for the result", "The bureau usually has 30 days from the day it gets your letter, or 45 if you dispute after getting your free annual report or send more information. It must send you the result."],
    ],
    letter: { ...ME, type: "credit", to: "Experian", toAddress: core.BUREAUS.Experian,
      items: [{ company: "Example Card Co", last4: "4321", wrong: "I paid this account in full in May 2026. The report still shows a balance.", fix: "correct", should: "Balance $0, paid" },
        { company: "Sample Auto Loans", last4: "", wrong: "", fix: "notmine", should: "" }],
      enclosures: [{ name: "Copy of my driver's license", attach: true }, { name: "Copy of a utility bill with my address", attach: true }, { name: "Copy of the paid-in-full letter from Example Card Co", attach: true }] },
    addresses: true,
    faq: [
      ["Can I dispute online instead?", "Yes, the bureaus take disputes online too. A letter leaves you with a copy and a receipt."],
      ["Can I get correct information removed?", "Usually not. But most negative items must come off after about seven years, and a bankruptcy after ten. You can dispute one that is too old."],
      ["What about a medical bill I already paid?", "The three bureaus have said they take paid medical collections off reports. Ask them to remove it."],
      ["What if the bureau doesn't fix it?", "You can complain to the <a href=\"https://www.consumerfinance.gov/complaint/\">Consumer Financial Protection Bureau</a>. First wait for the bureau's answer, or 45 days."],
      ["Should I write to the company that reported it too?", "You can. The CFPB has a sample letter for that company (see the sources)."],
    ],
    sources: [["15 U.S.C. § 1681i: how a bureau must handle a dispute", LII + "uscode/text/15/1681i"],
      ["15 U.S.C. § 1681c: how long items can stay", LII + "uscode/text/15/1681c"],
      ["CFPB: how long an investigation takes", "https://www.consumerfinance.gov/ask-cfpb/how-long-does-it-take-to-repair-an-error-on-a-credit-report-en-1339/"],
      ["Equifax: disputing by mail", "https://www.equifax.com/personal/help/article-list/-/h/a/mail-in-credit-report-dispute/"],
      ["FTC: Disputing errors on your credit reports", "https://consumer.ftc.gov/articles/disputing-errors-your-credit-reports"],
      ["CFPB: sample letters for credit report disputes", "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/sample-letters-dispute-credit-report-information/"]],
  },
  {
    dir: "credit-card-dispute-letter", hash: "card",
    title: "Credit card dispute letter (US): free sample and form",
    description: "How to dispute a wrong credit card charge in writing: the 60-day rule, the right address, a sample billing error letter and a free form.",
    h1: "Dispute a wrong credit card charge",
    lead: "You were charged twice, charged the wrong amount, charged after you cancelled, or never got what you paid for. A phone call alone does not protect your rights under this law. Send a letter.",
    urgent: "<strong>Debit card, or a card that was lost or stolen?</strong> Call the bank now, at the number on your card. Debit cards have different rules. Lost or stolen: call within two business days after you find out. Still have the card, but see charges you didn't make? Tell the bank at once, and within 60 days after it sent the statement, or you can lose money taken later. Already late? Still call now.",
    scope: "This page is for personal credit cards. Cards used mainly for a business have other rules.",
    steps: [
      ["Count 60 days", "Your letter must reach the card company within 60 days after it sent the first statement that shows the charge."],
      ["Use the right address", "Look for \"billing inquiries\" or \"billing errors\" on your statement. It's often not the address for payments."],
      ["Say what is wrong", "Name the charge, its date and amount, and the reason. Write one letter for each wrong charge."],
      ["Keep paying the rest of the bill", "If your letter reaches them within the 60 days, you can hold back the amount you dispute while they investigate, and only that amount."],
    ],
    letter: { ...ME, type: "card", to: "Example Bank", toAddress: "PO Box 200\nOmaha, NE 68101", last4: "9876", statementDate: "December 12, 2026", merchant: "FIT GYM 0042",
      chargeDate: "December 1, 2026", amount: "$59.99", reason: "cancelled", details: ["I cancelled my membership by email on September 15, 2026."],
      enclosures: [{ name: "Copy of my cancellation email", attach: true }] },
    faq: [
      ["How long do they have?", "They must write within 30 days to say they got your letter, unless they have already settled it. They must finish within two billing cycles, 90 days at most."],
      ["Can I send it by email or in the app?", "An email counts as written notice only if the card company says it accepts disputes that way. Mail is the safe choice."],
      ["What if the item was bad quality?", "If you accepted it, that usually isn't a billing error. Ask the seller for a refund in writing first. If that fails, you may be able to refuse to pay the card company for it. Limits apply, and only for what you haven't paid yet, so get advice before you pay that charge."],
      ["What if the 60 days are over?", "You can still ask the card company, but this law may not make it fix the charge. If nobody you allowed made the charge, report it anyway: federal law limits what you owe for it to $50, even after 60 days."],
    ],
    sources: [["15 U.S.C. § 1666: billing errors", LII + "uscode/text/15/1666"], ["12 CFR § 1026.13: how the card company must answer", LII + "cfr/text/12/1026.13"],
      ["12 CFR § 1026.12: charges you never allowed, and problems with what you bought", LII + "cfr/text/12/1026.12"],
      ["12 CFR § 1005.6: debit cards", LII + "cfr/text/12/1005.6"],
      ["FTC: Using credit cards and disputing charges", "https://consumer.ftc.gov/articles/using-credit-cards-disputing-charges"]],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const link = ([text, url]) => `<li><a href="${url}">${esc(text)}</a></li>`;

function page(p) {
  const url = `${SITE}us/${p.dir}/`, form = `../letters/#${p.hash}`;
  const letter = esc(core.render(core.normalize(p.letter)).trimEnd()).replace(/\[[^\]\n]+\]/g, "<mark>$&</mark>");
  const addresses = !p.addresses ? "" : `
    <section>
      <h2>Where to mail it</h2>
      <p class="lead">Check the address against the one on your report.</p>
      <div class="cards">
${Object.keys(core.BUREAUS).map((b) => `        <div class="bubble"><h3>${b}</h3><p>${esc(core.BUREAUS[b]).replace(/\n/g, "<br>")}</p></div>`).join("\n")}
      </div>
    </section>
`;
  return `<!doctype html>
<html lang="en">
<!-- Built by scripts/build_us_pages.js: edit that file, not this one. -->
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${p.description}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${p.description}">
  <meta property="og:image" content="${SITE}img/social-preview.png">
  <meta property="og:url" content="${url}">
  <link rel="icon" href="../../img/logo.png">
  <link rel="stylesheet" href="../../style.css">
</head>
<body>
<div class="wrap article">
  <header class="top">
    <a class="brand" href="../../"><img src="../../img/logo.png" alt="" width="44" height="44">Everyday Claude</a>
  </header>
  <main>
    <h1>${esc(p.h1)}</h1>
    <p>${esc(p.lead)} (United States)</p>
    <p class="warn">${p.urgent}</p>
${p.scope ? `    <p>${p.scope}</p>\n` : ""}    <p><a class="btn" href="${form}">Write my letter: free form</a></p>
    <p>No account. What you type isn't sent or saved.</p>

    <section>
      <h2>What to do</h2>
      <ol class="steps">
${p.steps.map(([h, t]) => `        <li><h3>${esc(h)}</h3><p>${t}</p></li>`).join("\n")}
      </ol>
    </section>

    <section>
      <h2>Sample letter</h2>
      <p class="lead">The person and companies are made up. Write the marked parts by hand on the printed letter.</p>
      <pre class="letter">${letter}</pre>
      <p><a class="btn" href="${form}">Fill in my own details</a></p>
    </section>
${addresses}
    <section>
      <h2>Common questions</h2>
${p.faq.map(([q, a]) => `      <h3>${esc(q)}</h3>\n      <p>${a}</p>`).join("\n")}
    </section>

    <section>
      <h2>Sources</h2>
      <ul>
${p.sources.map((s) => "        " + link(s)).join("\n")}
      </ul>
      <p>This is information, not legal advice. An AI assistant helped write this page and compared the rules with these sources on ${CHECKED}. No lawyer has reviewed it. These are federal rules; your state may give you more rights.</p>
      <p>Other letters: ${PAGES.filter((x) => x !== p).map((x) => `<a href="../${x.dir}/">${esc(x.h1)}</a>`).join(" · ")}</p>
    </section>
  </main>
  <footer>
    <p>Everyday Claude is an independent community project, not affiliated with Anthropic or any government office. GitHub hosts this page and logs visitors' IP addresses. <a href="${REPO}/issues/new?template=fix-or-correction.yml">Report a mistake</a> · <a href="${REPO}">GitHub</a></p>
  </footer>
</div>
</body>
</html>
`;
}

function build() { return PAGES.map((p) => [path.join(ROOT, "docs", "us", p.dir, "index.html"), page(p)]); }

if (require.main === module) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [file, html] of build()) {
    const name = path.relative(ROOT, file).replace(/\\/g, "/");
    if (check) {
      if (!fs.existsSync(file) || fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n") !== html) {
        console.log(`${name} is out of date: run node scripts/build_us_pages.js`);
        stale++;
      }
    } else {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
      console.log(`wrote ${name}`);
    }
  }
  if (check && !stale) console.log("the US help pages are up to date");
  process.exitCode = stale ? 1 : 0;
}
module.exports = { PAGES, build };
