# Changelog

What changed in each release. Downloads and full notes: [Releases](https://github.com/Potatohh/everyday-claude/releases).
The skill ZIP links in the README always point to the latest release.

## Unreleased (in `main`, not in a release yet)

- **Skills:** the rules that AI tools most often skipped in our tests now sit near the top of five skills:
  - professional-email: give a short and a fuller version, but only the short one when the user asks for one email or a short one;
  - resume-builder: ask for the job posting once, never add anything the user didn't say;
  - formal-letter: lead with the remedy the user chose;
  - plain-language: open with "In one sentence:", and list only numbers that are in the document;
  - turkey-tenant-letter: WhatsApp is easy to send but weak proof; ask for the monthly rent before checking the three months' rent cap.
- **Tests:** 69 written test cases (were 30; the README said 28). 39 are new, among them 6 routing cases (does the right skill, or none, get picked?) and two holiday cases (TP-7, TC-5); 32 haven't been run with a model yet. RB-3 ran first, in a 9-answer [pilot](evals/runs/2026-12-19-pilot-rb3.md) (one free model, 3 runs per arm, AI-graded): all 9 answers failed. The runs that used the skill had fewer invented items (2–4 per answer) than those without it (15–26); one run had the skill installed but never loaded it (16). After the resume-builder fix below, a [second pilot](evals/runs/2026-12-19-pilot-rb3-2.md) with the same model and request: without the skill 0 of 3 passed, v0.13.0 0 of 3, the fixed version 3 of 3 with no invented items. Six date cases ran once each ([log](evals/runs/2026-12-19-date-cases.md)): four passed; TP-6 (unsourced legal claims) and MN-3 (a wrong weekday) failed. All AI-graded; no person has checked them. New [pilot plan](evals/pilot-plan.md) for the next model run, and `scripts/affected_cases.py`, which lists the cases a change touches.
- **Weekdays:** ten skills no longer ask for a weekday next to a safety date ("act by [date]"), and every skill that gives a safety date (16 of 17) now says a weekday is added only if it was checked in the conversation, or the user gave it. Wrong weekdays (e.g. "Monday 22nd" for a Tuesday) were the most common date slip in our tool tests. In the three Turkish skills the safety date is a day the user can act on (not a Saturday, Sunday, official holiday or bayram, which starts at 13:00 on the arife day, Law 2429), kept apart from the legal deadline: a holiday never gives a later date, and the skills name a rule that moves a deadline past a holiday only where it was checked on mevzuat.gov.tr (İYUK m.8, HMK m.93, TBK m.93). The legal counting rules didn't change.
- **Contributing and privacy:** CONTRIBUTING explains how to add a test case and what to do when a check finds nothing to change; TASKS has 10-minute checks; the correction form, USE-CASES and SECURITY.md warn against posting real documents or personal details, and say what to do if it happened.
- **resume-builder:** nothing the user didn't say goes on the CV, now also named for languages and levels (the native language too), education, student status and the target job; the CV template no longer shows a filled-in example ("Turkish (native)"), which [the first pilot](evals/runs/2026-12-19-pilot-rb3.md) suggests was copied into all 5 answers that used the skill. If the user doesn't answer the questions, the draft keeps the placeholders. A placeholder never carries a claim (`[what you did there]`, not "Created [materials]"), and an end date the user didn't give is `[end date]`, not "Present".
- **Fixes from the model runs:** meeting-notes keeps relative dates ("next Friday") in the user's words unless it knows the meeting date, and says which day it took as "today"; professional-email adds no reason, promise or apology the user didn't give, in either version (a free model still added an offer in 2 of 3 reruns); formal-letter no longer treats the US 60-day billing-error rule as the deadline for a faulty product.
- **Start here:** the README opens with three questions that lead to the right skill without knowing its name, and one example (download, add, first request) side by side.
- **README:** the tool table has a "Tested version · model" column and, for each verified tool, how closely the answers followed the skill (AI-graded); a "Who checked what" list keeps AI tests, real users and experts apart; the demo picture has a text version.
- **Checks:** `scripts/validate.py` now also checks:
  - test-case numbering and the README counts;
  - links to headings, and empty skill bodies;
  - the changelog version;
  - real user folders and e-mail addresses.

  `scripts/test_validate.py` breaks a copy of the repo on purpose to prove each check works. It also runs guide 11's install, update and remove commands in a temporary folder. `scripts/package.py` builds the release ZIPs the same way every time (with a `SHA256SUMS.txt` that now has the same bytes on Windows too), checks ZIPs against it (`verify`), and compares them with a release. `scripts/community_health.py` counts merged pull requests, first-time, returning and repeat contributors, and fixed corrections for any three-month window (read-only).
- **Guide 11:** the PowerShell name check is now case-sensitive, like the Mac/Linux one: `Resume-Builder` used to pass and move the `resume-builder` folder. New notes on installing a fixed version, and on keeping your own changes when you update.
- **Weekly link check:** sites that refuse the robot (403, 429) are listed as "couldn't check automatically" instead of counted as working, and the check updates its open issue instead of opening a new one.
- **Trust:** a [register of claims that change over time](REVIEWING.md#claims-that-change-over-time), a 10-minute one-claim check, a [usage report form](https://github.com/Potatohh/everyday-claude/issues/new?template=usage-report.yml), and [what we know about real use](USE-CASES.md#what-we-know-about-real-use) (so far no confirmed real-user or expert report).

## 0.13.0 (17 December 2026)

- **Use the skills in other AI tools.** Apart from the changes below (turkey-tenant-letter, resume-builder, us-unemployment-appeal, seven YAML descriptions), the skills haven't changed: the same files in `skills/` work in Claude and in other tools that read the open Agent Skills format. New:
  - [Guide 11: use these skills with other AI tools](guides/11-use-with-other-ai-tools.md): which folder each tool reads, copy-paste install commands for Windows, Mac and Linux (one skill or all), a no-terminal way with the ZIP, and how to update and remove. The commands never replace or delete a folder that's already there: each download goes into a new temporary folder and stops if it fails, the other blocks do nothing unless the download ran in the same window, and updating or removing moves only the one skill you name into a backup folder.
  - A [compatibility table](README.md#use-with-other-ai-tools) in the README for Claude and 13 other tools, each with its official docs (checked 16 December 2026) and an honest status: ✅ verified, 🤝 community verified, 📄 documented (use not verified) or ⛔ unsupported.
  - **Verified in nine tools** (command-line versions). In a [third round](evals/runs/2026-12-16-other-tools-compat.md#third-round-all-17-skills-16-and-17-december-2026) (16 and 17 December) each tool got one request per skill, 17 in all: Antigravity, Amp, Copilot, Kiro and Codex used the right skill by itself for 17 of 17; Grok Build for the 13 of 13 that ran before its free limit; OpenCode and Goose (free Gemini API key) for 15 of 17 and Cline for 9 of 17, the rest when named. No graded answer ignored a skill it had loaded; most dropped some rules, and some stated a rule or a weekday wrongly (graded by AI). Qwen Code (free Gemini API key) also loaded the right skills, but 7 answers broke off with an API error and the unrelated-request check couldn't run, so it stays documented. Earlier rounds: Antigravity CLI 1.5.30, OpenCode 2.5.1, OpenAI Codex CLI (see below) and, in a [second round](evals/runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro), GitHub Copilot CLI 1.0.128 (free plan), Amp, Grok Build CLI 2.0.21, Kiro CLI 3.11.0 and Cline CLI 3.0.76 (free model). In the second round the first four used the right skill for both requests and none for the unrelated one; Cline, like OpenCode, used it for one of the two by itself and for the other when named; how closely their answers then followed the skill varied (Amp followed nearly every rule, the others dropped some, most often the "not legal advice" line). All tests ran in each tool's command-line version. In the first round both found and followed the skills, kept the safety notes and handled Turkish correctly (one run per check, graded by the maintainer's AI assistant, not independently); OpenCode didn't load the email skill by itself once, but did when it was named ([test log](evals/runs/2026-12-16-other-tools-compat.md)). OpenAI Codex listed all 17 skills in a [discovery check](evals/runs/2026-12-16-other-tools-compat.md#codex-discovery-only-check-no-model); first [model runs](evals/runs/2026-12-16-other-tools-compat.md#codex-cli-model-runs-auto-loading-not-confirmed) couldn't read the skill files, most likely because of our test setup; with a different setup, a [17-skill run](evals/runs/2026-12-16-other-tools-compat.md#codex-cli-17-skill-run-17-december-2026) (Codex CLI 0.167.0-alpha, a pre-release build, Windows, 17 December) used the right skill by itself for 17 of 17 requests and none for an unrelated one. Gemini CLI no longer accepts a personal Google sign-in; with a free Gemini API key it used the right skill by itself for 14 of 15 requests in an unfinished run, so it stays documented. Qwen Code's own free sign-in ended in April 2026; it was tested with a free Gemini API key. ZCode and the others are documented, use not verified.
  - A [compatibility report form](https://github.com/Potatohh/everyday-claude/issues/new?template=compatibility-report.yml): test a skill in the tool you use and post the result (about 10 minutes, no coding).
- Short sections in the Turkish, Spanish and Japanese READMEs and on the website.
- **Fix (turkey-tenant-letter):** the skill said to apply for mediation at "the courthouse in the district where the home is". In the second round all four tools (and OpenCode in the first round) turned that into a "Kadıköy courthouse", the wrong place (Kadıköy is served by the İstanbul Anadolu Adliyesi in Kartal). The skill now says to use the courthouse that serves the home's district, to name one only when sure, and to confirm which one it is before going, and explains who pays the mediator when there's no agreement (6325 m.18/A-13) and why to attend the first meeting (m.18/A-11). The "not legal advice" line is now always in the answer's final checklist, the defect rules cite TBK m.305–308 (was m.306–307, which left out compensation), and the skill no longer asks for the IBAN or phone number in chat (placeholders instead). Re-tests in two tools, and control requests for two other districts, got the courthouse right (one run each; the other tools weren't re-run) ([details](evals/runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro)).
- **Clearer descriptions (professional-email, resume-builder):** some free models in other tools skipped these two skills for simple requests and wrote the email or CV on their own. The descriptions now say to use the skill even for a short email or a first CV, and the email one now points to formal-letter, turkey-official-petition, the country letter skills and meeting-notes for their jobs. A small test only (17 December 2026, free models, [details](evals/runs/2026-12-16-other-tools-compat.md#description-re-test-17-december-2026)): in OpenCode the email skill loaded by itself in 0 of 3 runs before, 2 of 3 with the first new wording and 1 of 3 with the final one, so no clear improvement yet; the CV skill loaded in all 3 runs before and all 6 after (the third round's single miss looks like chance); four neighbouring requests (complaint, US tenant, Turkish petition, meeting notes) went to their own skill in 7 of 8 runs and never to the email skill. In Cline nothing changed (0 of 3 both times for both skills: it wrote the answer straight to a file without checking its skills; naming the skill still works). The skill bodies are unchanged by this; see the next item.
- **Stronger rules (resume-builder, us-unemployment-appeal):** in the same tests, small models still put duties the user never mentioned on the CV, and four tools stated Ohio's appeal deadline without a source, apparently from memory. resume-builder now opens with its most important rule: nothing goes on the CV, cover letter or LinkedIn text that the user didn't give; a typical item that may be true becomes a question or goes in an "add these only if they're really true" list under the CV, never into the CV itself; its example tables are marked as made-up examples. us-unemployment-appeal now says never to give a state's deadline from memory "even if you're sure", only from the notice or the state's official site with a link, and has a new row for "they say I quit, but I was laid off" (what counts as evidence when nothing is in writing). New test cases RB-2 and UU-2. Checked by AI agents only: an expert review, two independent tests (4/4 both times, the second before the last small fixes, which were not re-tested), two rounds of AI-played user-role tests (both "partly", 6/10 in the second) and the 100-critic review. In OpenCode's free model, CVs stating duties the user never gave went from 4 of 6 runs (old text, several items each) to 1 of 6 (one item); counting small embellishments too, about 3 of 6, so it is fewer but not gone; all runs with the unemployment skill looked the deadline up online before giving it, but none of the final 3 linked the source as the rule asks (small samples, [details](evals/runs/2026-12-17-cv-and-deadline-rules.md)). In the Claude app (claude.ai, one run each) the unemployment skill was used by itself and cited Ohio's official sites, but called 22 December a Monday (it is a Tuesday), so the skill now says to give dates without a weekday unless checked; for the CV request Claude used its own document tool instead of the skill, and the CV added no duties, only one flourish ("Confident with Excel"). A second 100-critic review then led to more small fixes (listed in the log); a quick re-test after them passed 4/4 (21/21) in an independent AI test, and in 2 OpenCode CV runs no unstated duty appeared, though small flourishes still did.
- **Fix:** five skills (germany-broadcast-fee, germany-immigration-office, us-debt-credit-letter, us-health-insurance-appeal, us-tenant-letter) had a colon in their description that broke the YAML header, so Claude Code could load some of them without their description (found with `claude plugin validate`). The colons are now dashes in those five YAML descriptions; the skill bodies are unchanged. The automatic check now catches this.

## 0.12.3 (15 December 2026)

- **us-tenant-letter**, fixing what the [before/after test](evals/runs/2026-12-15-before-after-ut1.md) and a realistic-user test found ([run log](evals/runs/2026-12-15-ut1-rerun-after-fix.md)):
  - Texas: names the penalty for skipping the last month's rent against the deposit (presumed bad faith, three times the rent withheld plus the landlord's attorney's fees, Prop. Code § 92.108), and no longer lists § 92.108 among the landlord's penalties (that is § 92.109).
  - Keep proof of returning the keys (the deadline often runs from that day).
  - Before move-out: one letter only; the deposit demand is offered for later.
  - The "act by" date now comes with the legal deadline said once in plain words.
  - What to say when the tenant fears a "cleaning" charge, and how to send the letter without a printer or before they can pay for certified mail (except where the law requires certified mail or hand delivery, as for Florida's move-out notice).

## 0.12.2 (15 December 2026)

- **us-tenant-letter:** the Illinois source link pointed to the wrong law (the Good Samaritan Food Donor Act); it now points to the Security Deposit Return Act (765 ILCS 710). The Illinois rules in the skill were re-checked and are unchanged. Found by the new weekly link check.
- **An honest before/after test** in the README: the same Texas renter question to Claude with and without a skill, both answers unedited and graded by a separate agent ([run log](evals/runs/2026-12-15-before-after-ut1.md)). Plain Claude knew the law and gave more legal detail; the skill made the answer something you can act on today.
- Weekly link check: official sites that block automated checks (FTC, ilga.gov, the Turkish trade ministry, the German Federal Court) are now checked by hand instead of raising false alarms.

## 0.12.1 (15 December 2026)

- **Clear limits up front:** the README now says at the top that skills give information, not legal advice, and shows for each country skill whether a local expert has reviewed it (none yet).
- **[Review a skill](REVIEWING.md):** a checklist for lawyers, caseworkers, advocates and people with first-hand experience to review one skill in about 30 minutes, credited by name.
- **Automatic checks** on every pull request: skill names and descriptions, the plugin list, and links inside the repository. Web links to official sources are checked weekly, and broken ones open an issue.
- [SECURITY.md](SECURITY.md) and [CHANGELOG.md](CHANGELOG.md).
- Turkish skills now end with the same "written by / not yet reviewed" note as the others.
- Glossary: "Issue" (thanks @alinnagraj1).

## 0.12.0 (5 December 2026)

- New US skills: **us-health-insurance-appeal**, **us-unemployment-appeal**, **us-billing-dispute**.

## 0.11.0 (5 December 2026)

- New Germany skills: **germany-benefits-objection**, **germany-immigration-office**, **germany-broadcast-fee**.
- First US skills: **us-tenant-letter**, **us-debt-credit-letter**.

## 0.10.1 (4 December 2026)

- Every skill tried by an agent playing its real user; every skill now starts with "How to answer" rules (what to do today first, plain words, no false reassurance).

## 0.10.0 (4 December 2026)

- First Germany skill: **germany-tenant-letter**.

## 0.9.0 (3 December 2026)

- New Türkiye skills: **turkey-consumer-complaint**, **turkey-tenant-letter**.
- Website: copy a skill's text to try it without installing.

## 0.8.0 (3 December 2026)

- The project becomes a library of paperwork skills, country by country: country table, [Add your country](ADD-YOUR-COUNTRY.md), and a country-skill template.

## 0.7.1 (3 December 2026)

- Fixes after an outside review (turkey-official-petition rules for foreigners and for zoning and tax fines, website menu path, guide navigation).

## 0.7.0 (3 December 2026)

- Each skill as a ZIP for the Claude app; guide 08 on uploading skills.
- Spanish README, the first outside contribution (thanks @gardemia-desing).
