# Review a skill (about 30 minutes, no coding)

Every country skill here was drafted from official sources and tested, but **most have not yet been checked by someone who works with these rules every day.** That check is the most valuable contribution this project can get.

**Who we're looking for:** lawyers, paralegals, legal aid and advice workers, tenant and consumer advocates, benefits and immigration caseworkers, patient advocates, social workers, law students, and people who have been through the process themselves.

**What you get:** your name (and role, if you like) on the skill and in the README's [country table](README.md#countries), and a merged pull request on your GitHub profile. Your review is a voluntary community check, credited as such: it is not legal advice to anyone and not a professional engagement, and the skills say clearly that they are information only. If you're unsure about your employer's or professional body's rules on volunteer work, check with them first.

## Which skills need a review

| Skill | Country | What to know |
| --- | --- | --- |
| [us-tenant-letter](skills/us-tenant-letter/SKILL.md) | 🇺🇸 US (CA, NY, TX, FL, WA, AZ, NJ, IL) | Security deposits, repairs. Reviewing just one state is welcome. |
| [us-debt-credit-letter](skills/us-debt-credit-letter/SKILL.md) | 🇺🇸 US | FDCPA / Reg F debt validation, FCRA credit disputes |
| [us-health-insurance-appeal](skills/us-health-insurance-appeal/SKILL.md) | 🇺🇸 US | ACA internal appeal and external review |
| [us-unemployment-appeal](skills/us-unemployment-appeal/SKILL.md) | 🇺🇸 US | UI denial and overpayment appeals. Reviewing just one state is welcome. |
| [us-billing-dispute](skills/us-billing-dispute/SKILL.md) | 🇺🇸 US | FCBA, Reg E, chargebacks |
| [germany-tenant-letter](skills/germany-tenant-letter/SKILL.md) | 🇩🇪 Germany | Mietkaution, Mängelanzeige |
| [germany-benefits-objection](skills/germany-benefits-objection/SKILL.md) | 🇩🇪 Germany | Widerspruch against Jobcenter and other decisions |
| [germany-immigration-office](skills/germany-immigration-office/SKILL.md) | 🇩🇪 Germany | Fiktionsbescheinigung, expiring permits |
| [germany-broadcast-fee](skills/germany-broadcast-fee/SKILL.md) | 🇩🇪 Germany | Rundfunkbeitrag exemption and enforcement |
| [turkey-official-petition](skills/turkey-official-petition/SKILL.md) · [turkey-consumer-complaint](skills/turkey-consumer-complaint/SKILL.md) · [turkey-tenant-letter](skills/turkey-tenant-letter/SKILL.md) | 🇹🇷 Türkiye | Petitions, consumer arbitration, tenant letters |

Before you start, open the [Review a skill](https://github.com/Potatohh/everyday-claude/issues/new?template=skill-review.yml) form with just the skill name and what you plan to check (you can add your findings later as a comment), and look at [open reviews](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue%20is%3Aopen%20%22Review%3A%22%20in%3Atitle) so two people don't check the same thing at once.

## The checklist

Open the skill file and read it as if a worried, non-expert person in your country will follow it tomorrow. You don't need to check everything: **say what you checked.**

1. **Deadlines.** Are the time limits right, and does the skill say when the clock starts?
2. **The right office.** Does it send people to the right place (court, agency, ombudsman, company department)?
3. **Dangerous advice.** Is there anything that could make someone lose money, a right or their home (for example, stopping rent, missing an appeal, admitting a debt)?
4. **Missing exceptions.** Is there a common situation where the general rule doesn't apply and the skill doesn't warn about it?
5. **Free help.** Are the free help options real and current?
6. **Sources.** Do the official links still work and say what the skill says?
7. **Out of date.** Has a law, amount or form changed recently?

## Short on time? Check one claim (10 minutes)

Pick one row from the table below. Open the source, find the sentence that supports the claim, and tell us in the [Review a skill](https://github.com/Potatohh/everyday-claude/issues/new?template=skill-review.yml) form (put it in "What did you check and find correct", or in "What is wrong"):

- **The claim** you checked, as it appears in the skill.
- **The source** you used: link, section or article number, and date or version.
- **Your answer:** "right", "wrong, it should say …", or "can't tell from this source".
- **Your background**, if you like (for example "tenant advisor, Berlin").

One checked claim is a real contribution: we record it in the table, with your name if you tick the credit box.

## Claims that change over time

These are the claims most likely to go out of date. **A link that opens is not the same as a claim that is right**, so the table tracks them separately.

| Claim (as in the skill) | Skill | Source the skill cites | Link opens? | Claim checked by an expert? | Check again |
| --- | --- | --- | --- | --- | --- |
| Consumer arbitration (*Tüketici Hakem Heyeti*) for disputes "less than 237.000 TL", applications in 2027 | turkey-consumer-complaint | [Ticaret Bakanlığı tebliği, Resmî Gazete 25.12.2026, sayı 33471](https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-8.htm), m.3 | Opened and read by the maintainer's AI assistant, 2 Jan 2027 | No (the tebliğ says "altında": exactly 237.000 TL is not below it; test case TC-3) | When the 2028 figure is published, usually in late December |
| A deposit can't be more than three months' rent (TBK m.342/1) | turkey-tenant-letter | 6098 sayılı TBK, mevzuat.gov.tr | Answered a one-off check, 19 Dec 2026 | No | When the skill changes |
| Broadcast fee 18.36 € a month in 2026 | germany-broadcast-fee | **None for the amount** (the sources cover exemptions and enforcement) | — | No | Before 2027; a source for the amount is needed |
| Bürgergeld became Grundsicherungsgeld from 1 July 2026 | germany-benefits-objection | Bundesregierung press page | Answered a one-off check, 19 Dec 2026 | No | When the skill changes |
| California: deposit back within 21 days; cap of one month's rent for deposits from 1 July 2024 | us-tenant-letter | Cal. Civil Code § 1950.5 (leginfo) | **Not checked automatically**: the site may refuse robots (403); check in a browser | No | When the skill changes |
| Florida deposit rules (15/30 days) | us-tenant-letter | Florida Statutes § 83.49, **2026 edition** link | Answered a one-off check, 19 Dec 2026 | No | When the 2027 edition is online (update the link) |
| US letter form and the three US help pages: the dispute, 30/45-day and 60-day rules, the statute sentences, and the mailing addresses of Equifax, Experian and TransUnion | [US letter form](scripts/us_letter_form/letter.js) and [help pages](scripts/build_us_pages.js) (`CHECKED` in `scripts/build_us_letter_form.py` and `scripts/build_us_pages.js`; change those dates only after a new check). A changed rule may also be in us-debt-credit-letter and us-billing-dispute: change all together | 15 U.S.C. §§ 1643, 1666, 1681c, 1681i, 1681j, 1692a, 1692g; 12 CFR 1005.6, 1006.34, 1006.38, 1026.3, 1026.12 and 1026.13; the bureaus' and FTC pages | Read by two AI agents, 25 Dec 2026 | No | By 25 June 2027, or when a rule changes |
| CFPB complaint rules changed in 2026 | us-billing-dispute, us-debt-credit-letter | CFPB complaint portal | **Not checked automatically**: the site refuses robots (403) | No | When the skill changes, in a browser |

A "one-off check" means the page answered an HTTP request (status 200) on that day, made by the maintainer's AI assistant; nobody read the page. It doesn't show the claim is right.

### Official sites checked by hand

These sites refuse automated link checks, so the weekly check skips them ([links.yml](.github/workflows/links.yml)). A person opens them in a browser instead.

| Site | Used in | Last checked by hand (as recorded in links.yml) | Who checks | Check again |
| --- | --- | --- | --- | --- |
| consumer.ftc.gov | formal-letter, us-billing-dispute, us-debt-credit-letter | 15 Dec 2026 | Maintainer | When one of these skills changes |
| ilga.gov | us-tenant-letter | 15 Dec 2026 | Maintainer | Same |
| tuketici.ticaret.gov.tr, tuketicisikayeti.ticaret.gov.tr (reachable only from Türkiye) | turkey-consumer-complaint | 15 Dec 2026 | Maintainer, or a reviewer in Türkiye | Same |
| bundesgerichtshof.de | germany-tenant-letter | 15 Dec 2026 | Maintainer | Same |
| gesetze-im-internet.de (39 links) | four Germany skills | 15 Dec 2026 | Maintainer | Same |
| consumerfinance.gov (CFPB), leginfo.legislature.ca.gov | us-billing-dispute, us-debt-credit-letter, us-tenant-letter | Not yet by hand (the weekly check lists them as "couldn't check" if they refuse it) | Maintainer | Next time one of these skills changes |

When you check one of these, update its row in your pull request.

## Sending your review

**Easiest, no GitHub knowledge needed:** fill in the [Review a skill](https://github.com/Potatohh/everyday-claude/issues/new?template=skill-review.yml) form. We make the changes and credit you.

**To get a merged pull request in your name (about 5 extra minutes, browser only):**

1. Open the skill's `SKILL.md` and click the pencil icon (✏️). GitHub will ask you to fork the repository: that's normal.
2. Correct anything that is wrong, if you like. Otherwise leave the text as it is.
3. At the end of the file, replace only the bold **"Not yet reviewed…"** sentence (keep "Skill written by…" and the rest of the line), for example:
   `Reviewed by @your-name (tenant attorney, California), December 2026: California sections checked.`
4. Click **Commit changes… → Propose changes → Create pull request.** In the description, list what you checked and anything you weren't sure about.

Full step-by-step with pictures of each button: [Your first pull request in 5 minutes](CONTRIBUTING.md#your-first-pull-request-in-5-minutes-browser-only).

This is a volunteer project, so there's no guaranteed response time, but we usually reply within a few days. We run the skill's tests again with your corrections before merging. If we disagree with a change, we'll explain why and show our source.
