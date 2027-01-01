# Everyday Claude

**Free letter forms and Claude skills for real-life paperwork, country by country.**

[![Validate](https://github.com/Potatohh/everyday-claude/actions/workflows/validate.yml/badge.svg)](https://github.com/Potatohh/everyday-claude/actions/workflows/validate.yml) [![Latest release](https://img.shields.io/github/v/release/Potatohh/everyday-claude)](https://github.com/Potatohh/everyday-claude/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Letters to a debt collector, a landlord, a public office or an insurer, written the way it is done **in the country you live in**. No coding.

### Try it now: nothing to install

**[Write a US dispute letter](https://potatohh.github.io/everyday-claude/us/letters/)** ([debt collector](https://potatohh.github.io/everyday-claude/us/debt-collector-dispute-letter/) · [credit report mistake](https://potatohh.github.io/everyday-claude/us/credit-report-dispute-letter/) · [wrong credit card charge](https://potatohh.github.io/everyday-claude/us/credit-card-dispute-letter/))<br>
**[Türkiye için dilekçe yaz](https://potatohh.github.io/everyday-claude/tr/dilekce/)** (Turkish petition form)

<p align="center"><a href="https://potatohh.github.io/everyday-claude/us/letters/"><img src="docs/img/us-letter-form.png" width="760" alt="The US dispute letter form with a made-up example: boxes about a debt collector on the left, the finished letter on the right."></a></p>

No account, no AI while you type, and nothing you type is sent or saved. For everything else, add a skill to Claude and ask in your own words: [18 free skills](#countries).

> **Information, not legal advice.** Laws change, so check the deadline on your own papers. Each country skill lists its official sources; no local expert has reviewed them yet: [can you?](REVIEWING.md)

🌐 **[Website](https://potatohh.github.io/everyday-claude/)** · 🗺️ **[Add your country](ADD-YOUR-COUNTRY.md)** · 🌍 [Türkçe](translations/tr/README.md) · [Español](translations/es/README.md) · [日本語](translations/ja/README.md) · [বাংলা](translations/bn/README.md) · [Ελληνικά](translations/el/README.md) · [Polski](translations/pl/README.md) · [➕ your language](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue%20is%3Aopen%20label%3Atranslation%20no%3Aassignee)

## What a skill does

<p align="center"><img src="docs/img/demo.svg" width="760" alt="A user types a messy request about a leaking dishwasher; with the Turkish consumer-complaint skill, Claude names the right office, the user's right and the next steps, and drafts the notice without inventing anything."></p>

<details>
<summary>Text version of the picture</summary>

**You type** (in Turkish, as people really write): *"bulaşık makinesi 3 ay önce aldım 24 bin, 2 kere servise gitti yine su akıtıyor. paramı geri istiyorum"* (I bought a dishwasher 3 months ago for 24 thousand, it went to the service twice and still leaks. I want my money back.)

**Claude, with the turkey-consumer-complaint skill:**

- **Right office:** Tüketici Hakem Heyeti, below the 2026 limit, free to apply.
- **Your right:** a refund after 2 failed repairs (Law 6502, art. 11 and 56).
- **Notice to the seller,** drafted, then the text for the online application.
- **Nothing invented:** it asks for the invoice and service numbers.

</details>

### Which skill do I need? (3 questions)

1. **Do you only want to understand a paper you got** (a contract, a letter, a lab report)? → [plain-language](skills/plain-language/SKILL.md). Want to object to a decision in it (benefits, insurance, unemployment, a residence permit) or answer it? → question 3.
2. **Who are you writing to?** A boss, teacher or client → [professional-email](skills/professional-email/SKILL.md). A job application → [resume-builder](skills/resume-builder/SKILL.md). A company, landlord or office about a problem → question 3. (Notes from a meeting → [meeting-notes](skills/meeting-notes/SKILL.md).)
3. **Which country is it in?** Türkiye, Germany or the US, and a skill in [Countries](#countries) fits your problem → that skill (for example a landlord in Germany → germany-tenant-letter). No skill fits, or another country → [formal-letter](skills/formal-letter/SKILL.md).

**Try one now** (example: a complaint letter in the Claude app):

| 1. Download | 2. Add it to Claude | 3. Ask in your own words |
| --- | --- | --- |
| [⬇ formal-letter.zip](https://github.com/Potatohh/everyday-claude/releases/latest/download/formal-letter.zip) (don't unzip it) | In the Claude app's settings, turn on code execution (file creation), then upload the ZIP under Plugins → Add → Upload plugin (English web app, December 2026), about 2 minutes ([guide 8](guides/08-skills-in-the-claude-app.md); menu names can differ) | *"My new kettle broke after 2 weeks and the shop won't answer. Write a complaint letter."* (a made-up example: use your own facts, never your ID or card numbers) |

---

## Countries

A general answer can get the office or the deadline wrong. Each country skill is drafted from official sources and tested before release. None has been reviewed by a local expert yet. **Do you work with these rules? [Review a skill](REVIEWING.md)** in about 30 minutes and get credited by name.

| Country | Skill | What it does |
| --- | --- | --- |
| 🇹🇷 Türkiye | [turkey-official-petition](skills/turkey-official-petition/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-official-petition.zip) | *Dilekçe* to municipalities, schools, SGK, tax offices: format, legal deadlines, where to submit. Also as a [fill-in form](https://potatohh.github.io/everyday-claude/tr/dilekce/) |
| 🇹🇷 Türkiye | [turkey-consumer-complaint](skills/turkey-consumer-complaint/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-consumer-complaint.zip) | Faulty product or service: notice to the seller, Tüketici Hakem Heyeti application, yearly money limit, objection deadline |
| 🇹🇷 Türkiye | [turkey-tenant-letter](skills/turkey-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/turkey-tenant-letter.zip) | Getting the deposit back or a repair done: request, notarial notice, bank-account and 3-month rules, mandatory mediation |
| 🇩🇪 Germany | [germany-tenant-letter](skills/germany-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-tenant-letter.zip) | Getting the *Mietkaution* back or a repair done (*Mängelanzeige*): German letters, the 3-month cap, no fixed deadline, rent-reduction risks, Mieterverein / Beratungshilfe / Mahnbescheid. |
| 🇩🇪 Germany | [germany-benefits-objection](skills/germany-benefits-objection/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-benefits-objection.zip) | Objecting to a Jobcenter, Agentur für Arbeit, Elterngeld, health-insurance or Kindergeld decision (*Widerspruch* / *Einspruch*): the one-month deadline, when an objection doesn't stop a cut, *Überprüfungsantrag*, free help |
| 🇩🇪 Germany | [germany-immigration-office](skills/germany-immigration-office/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-immigration-office.zip) | Residence permit about to expire and no appointment at the *Ausländerbehörde*: applying in time so the old permit keeps counting, *Fiktionsbescheinigung* for the employer, reminders, travel risks, free help |
| 🇩🇪 Germany | [germany-broadcast-fee](skills/germany-broadcast-fee/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/germany-broadcast-fee.zip) | The *Rundfunkbeitrag* ("GEZ"): exemption up to 3 years back for benefit recipients, deregistering, objecting to a *Festsetzungsbescheid*, what to do when enforcement starts |
| 🇺🇸 United States | [us-tenant-letter](skills/us-tenant-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-tenant-letter.zip) | Getting the security deposit back or repairs done: demand letter, repair request, deadlines for CA, NY, TX, FL, WA, AZ, NJ, IL (and how to look up other states), why withholding rent is risky, code enforcement, small claims |
| 🇺🇸 United States | [us-debt-credit-letter](skills/us-debt-credit-letter/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-debt-credit-letter.zip) | Debt collector letters (validation and dispute within the deadline, stop contact, old debts, what to do if sued) and credit report errors (disputes with Equifax, Experian, TransUnion; identity theft). Also as a [fill-in form](https://potatohh.github.io/everyday-claude/us/letters/) |
| 🇺🇸 United States | [us-health-insurance-appeal](skills/us-health-insurance-appeal/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-health-insurance-appeal.zip) | Appealing a health insurance denial (claim or prior authorization refused, "not medically necessary"): urgent appeals, the 180-day internal appeal, independent external review, the doctor's letter, free help; points Medicare and Medicaid to their own systems |
| 🇺🇸 United States | [us-unemployment-appeal](skills/us-unemployment-appeal/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-unemployment-appeal.zip) | Appealing a state unemployment (UI) denial or overpayment: the short deadline on the notice, keep filing weekly claims, the phone hearing and how to prepare, overpayment waivers |
| 🇺🇸 United States | [us-billing-dispute](skills/us-billing-dispute/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-billing-dispute.zip) | Disputing a wrong charge: credit card billing error notice (60 days), debit card and bank errors, chargebacks, stolen cards, scams and payment apps, refund letter to the merchant. Also as a [fill-in form](https://potatohh.github.io/everyday-claude/us/letters/) |
| 🇧🇩 Bangladesh | [bangladesh-cv-experience-certificate](skills/bangladesh-cv-experience-certificate/SKILL.md) · [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/bangladesh-cv-experience-certificate.zip) | Job paperwork done the Bangladeshi way: which personal-details rows a job circular actually asks for (father's and mother's names, date of birth, religion, nationality, present and permanent address), keeping Bangla and English spellings matching the SSC certificate and NID, and a polite request to a former employer for an experience certificate with the exact designation, department, joining and leaving dates and purpose |
| 🌍 **Your country** | **[Add it →](ADD-YOUR-COUNTRY.md)** | Know how a piece of paperwork works where you live? |

**Writers wanted:** 🇩🇪 Germany: [Kündigung (cancel a phone, gym or internet contract)](https://github.com/Potatohh/everyday-claude/issues/8) · 🇮🇳 India: [RTI (Right to Information) application](https://github.com/Potatohh/everyday-claude/issues/9) · 🇬🇧 United Kingdom: [Letter to a council (repairs, council tax, parking appeal)](https://github.com/Potatohh/everyday-claude/issues/7) · 🇺🇸 United States: [Small claims demand letter](https://github.com/Potatohh/everyday-claude/issues/19) · 🇧🇷 Brazil: [reclamação to a company / Procon](https://github.com/Potatohh/everyday-claude/issues/20) · 🇪🇸 Spain: [hoja de reclamaciones follow-up](https://github.com/Potatohh/everyday-claude/issues/21) · 🇲🇽 Mexico: [Complaint to Profeco](https://github.com/Potatohh/everyday-claude/issues/22) · 🇮🇩 Indonesia: [Consumer complaint letter](https://github.com/Potatohh/everyday-claude/issues/23)

**Adding a country needs no coding.** Know how it works but not the law? Tell us in 15 minutes and we help with the sources. Or write the whole skill in about an hour. Either way we test it before merging, and your name goes in the table. [Here's how](ADD-YOUR-COUNTRY.md).

🗳️ **Which country should come next?** [Vote in the poll](https://github.com/Potatohh/everyday-claude/discussions/24) (one click with a free GitHub account), or comment with your country if it's not listed.

## Letter forms: no AI, nothing to install

Two forms that write the letter while you fill in boxes. The letter contains what you type or choose plus fixed sentences, and what's missing stays a [blank]. They send and save nothing.

| Form | For | Open | Offline file |
| --- | --- | --- | --- |
| 🇺🇸 **US dispute letter** | A debt collector, a credit report mistake, or a wrong credit card charge. Federal rules, the same in every state | **[Open the form](https://potatohh.github.io/everyday-claude/us/letters/)** | [us-letter-form.html](https://github.com/Potatohh/everyday-claude/releases/latest/download/us-letter-form.html) |
| 🇹🇷 **Dilekçe** (Turkish petition) | A request, an objection or an information request to a public office in Türkiye | **[Formu aç](https://potatohh.github.io/everyday-claude/tr/dilekce/)** (in Turkish) | [dilekce-formu.html](https://github.com/Potatohh/everyday-claude/releases/latest/download/dilekce-formu.html) |

An AI assistant wrote the fixed sentences and checked the rules against official texts. No lawyer has reviewed them, and neither works out your deadline: use the date on your papers. [Known limits](TESTING.md#known-limits-of-the-turkish-petition-skill-and-form) · [Try the Turkish form and tell us](evals/field-test-petition.md)

## Skills that work in every country

These handle everyday writing anywhere, and reply in whatever language you write in. None of them has been reviewed by an expert yet (each skill says so at the end).

| Skill | What it does | Download |
| --- | --- | --- |
| [formal-letter](skills/formal-letter/SKILL.md) | Complaint, refund, repair and appeal letters to companies, landlords, schools and offices, plus what to do if there's no reply | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/formal-letter.zip) |
| [plain-language](skills/plain-language/SKILL.md) | Explains contracts, official letters and medical reports in simple words, and points out deadlines and risks | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/plain-language.zip) |
| [professional-email](skills/professional-email/SKILL.md) | Turns rough notes into a short, polite, clear work email | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/professional-email.zip) |
| [resume-builder](skills/resume-builder/SKILL.md) | Builds or improves a CV and cover letter for a specific job, with country conventions | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/resume-builder.zip) |
| [meeting-notes](skills/meeting-notes/SKILL.md) | Turns messy notes or transcripts into decisions, tasks and a follow-up message | [⬇ ZIP](https://github.com/Potatohh/everyday-claude/releases/latest/download/meeting-notes.zip) |

## How to use them

**In the Claude app** (claude.ai or desktop; we haven't tested uploading from a phone; Anthropic's help page says skills work on the free plan, our own test used a Pro plan): download a ZIP above, then upload it under **Plugins → Add → Upload plugin** (the English web app as a contributor saw it on 21 December 2026). Menu names change: in our test on 17 December 2026, the Turkish interface showed it under *Keşfet → Eklentileriniz → Ekle*. Don't unzip it. [Step-by-step guide](guides/08-skills-in-the-claude-app.md).

**In Claude Code (terminal version):** install every skill at once:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

Then just ask normally: *"My landlord won't return my deposit, help me write to him."* Claude notices the skill fits and follows it.

**With one command** (needs Node.js; lists the skills and asks which to install, using the open-source [skills](https://github.com/vercel-labs/skills) tool, which isn't ours, installs the newest version from this page and [sends anonymous usage statistics](https://github.com/vercel-labs/skills) unless you set `DISABLE_TELEMETRY=1`):

```
npx skills add Potatohh/everyday-claude
```

**In another AI tool** (Codex, OpenCode, ZCode, Gemini, Copilot and more): see below.

## Use with other AI tools

The skills are plain text in the open [Agent Skills](https://agentskills.io) format, so many AI tools can read the same files. **[How to install them](guides/11-use-with-other-ai-tools.md)** (Windows, Mac, Linux; one skill or all).

- **We ran them ourselves in the command-line versions of:** Claude Code, Antigravity, OpenCode, OpenAI Codex, Grok Build, GitHub Copilot, Goose, Amp, Kiro and Cline.
- **Partly tested or only documented:** Claude app, ZCode, Gemini CLI, Qwen Code, Windsurf / Devin.

One run per request, graded by an AI. Versions, models, results and what went wrong: **[COMPATIBILITY.md](COMPATIBILITY.md)**.

## See it in action

**You type:**

> email to my manager. cant come thurs, dentist. will finish report wed instead. can someone cover the 10am client call

**Claude replies with** (using **professional-email**):

> **Subject:** Out on Thursday: report moved to Wednesday
>
> Hi Sarah,
>
> I have a dentist appointment on Thursday, so I won't be in that day. To keep things on track, I'll finish the report on Wednesday instead. Could someone cover the 10am client call? I'm happy to brief them on Wednesday.
>
> Thanks,
> Alex

The skill asks for anything it can't guess (like your manager's name) instead of inventing it.

## Why I built this

I spend my whole day talking to AI; even when I'm out doing errands, I'm asking it things on my phone. So I know when to trust it and when not to.

I built this for people who don't live with AI the way I do: people with a career and some years behind them, who ask Claude for help but have that nagging doubt, *"is this actually right?"* I want them to work without that doubt, and to know where to check what Claude tells them.

I'm not a programmer; I run this project together with Claude Code. I don't trust anything that hasn't been tested, so every skill gets at least one test before it's released, and the failures stay public.

## How we test the skills

1. **Automatic checks** on every change: files, links, counts and both letter forms, opened in a real browser. They don't judge the answers.
2. **Test requests graded by AI:** **79 written test cases covering all 18 skills** (28 of them have not been run with a model yet). Some runs fail, and the failures stay in the log. In one small test, "make my CV impressive" got 24 invented items in 3 answers without a skill and none in 3 with the fixed one (one of two re-check graders disputed one of those 3). One model and one request: a direction, not a success rate.
3. **AI role-play:** an AI agent plays the person who needs the letter and says whether they would send it.
4. **People:** no confirmed user report and no lawyer's review yet. [You can change that](REVIEWING.md).

Every round, with numbers, limits and failures: **[TESTING.md](TESTING.md)**. Found a mistake? [Tell us](https://github.com/Potatohh/everyday-claude/issues/new/choose) and we'll add it as a test.

## New to Claude? Beginner guides

Plain-English guides for people who don't code. Start with **[Start here](guides/00-start-here.md)**.

| # | Guide | What you'll learn |
| --- | --- | --- |
| 0 | **[Start here: your first 15 minutes](guides/00-start-here.md)** | Do you need Claude Code? Install, a practice folder, three safe first tasks |
| 1 | [What is Claude Code?](guides/01-what-is-claude-code.md) | Claude vs. Claude Code, and what non-coders can do with it |
| 2 | [Installing plugins](guides/02-installing-plugins.md) | Finding, installing and removing plugins safely |
| 3 | [What is MCP? Cleaning up unused servers](guides/03-what-is-mcp.md) | Listing and removing MCP servers |
| 4 | [Saving tokens](guides/04-saving-tokens.md) | Effort levels, UltraCode, and making your usage limit last |
| 5 | [Security: check your settings](guides/05-security.md) | The risk of "free Claude" proxy setups |
| 6 | [What is a skill and how do I write one?](guides/06-writing-skills.md) | Writing your own skill without code |
| 7 | [Glossary](guides/07-glossary.md) | Token, MCP, prompt, repo… in plain English |
| 8 | [Using these skills in the Claude app](guides/08-skills-in-the-claude-app.md) | Download a ZIP and upload it: no Claude Code needed |
| 9 | [Privacy: what to share, and what not to](guides/09-privacy.md) | What never to paste, placeholders, and the privacy settings that matter |
| 10 | [Summarise a long PDF or document](guides/10-summarise-a-pdf.md) | Drag in a file, paste a ready-made request: works on the free plan |
| 11 | [Use these skills with other AI tools](guides/11-use-with-other-ai-tools.md) | Codex, OpenCode, ZCode, Gemini, Copilot…: install, update and remove |
| 12 | [10 rules for asking Claude good questions](guides/12-asking-good-questions.md) | Ten ways to turn a vague request into a useful one |

## Contributing

**Know the rules where you live, or work with them?** [Review a skill](REVIEWING.md) (about 30 minutes): lawyers, advocates, caseworkers and people who've been through it. This is the most valuable help right now.

**Or add your country.** [Add your country](ADD-YOUR-COUNTRY.md): share what you know in 15 minutes or write the skill in about an hour, no coding, tested by us before merging, and your name in the table above.

Smaller ways to help (5–30 minutes): add your country's row to the formal-letter [country notes](https://github.com/Potatohh/everyday-claude/issues/15), [translate the README](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue%20is%3Aopen%20label%3Atranslation%20no%3Aassignee), fix a typo, or share how you use Claude in [USE-CASES.md](USE-CASES.md). All tasks: [TASKS.md](TASKS.md) · How to contribute from your browser: [CONTRIBUTING.md](CONTRIBUTING.md).

**First time on GitHub?** [Your first pull request in 5 minutes](CONTRIBUTING.md#your-first-pull-request-in-5-minutes-browser-only), straight from your browser.

**Have a question?** Ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a). No question is too basic, and you don't need to know Git.

### Contributors

Thank you to everyone who has improved this project:

- [@gardemia-desing](https://github.com/gardemia-desing): Spanish translation of the README
- [@Ryuto-dev](https://github.com/Ryuto-dev): Japanese translation of the README
- [@alinnagraj1](https://github.com/alinnagraj1): "Issue" entry in the glossary; new upload steps and screenshot in guide 8
- [@XD4RK-W4RR10R](https://github.com/XD4RK-W4RR10R): Bengali translation of the README
- [@panosandreou1](https://github.com/panosandreou1): Greek translation of the README
- [@kr1shhna](https://github.com/kr1shhna): clearer "Issue" and "MCP" entries in the glossary
- [@olaf6630](https://github.com/olaf6630): Polish translation of the README
- [@mdabydeen](https://github.com/mdabydeen): stricter skill header check in `validate.py`, with tests
- [@jeremyjpj0916](https://github.com/jeremyjpj0916): guide 12, "10 rules for asking Claude good questions"
- [@AKM-8byte](https://github.com/AKM-8byte): list fix in the Turkish "Start here" guide
- [@webuyibuy](https://github.com/webuyibuy): clearer wording in guide 4, "Saving tokens"

*Your name goes here when your first pull request is merged.*

## Project

[Changelog](CHANGELOG.md) · [Security and safety reports](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md) · Every pull request is checked automatically ([what we check](scripts/validate.py)).

## License

[MIT](LICENSE). Use it, share it, change it.

This is an independent community project and is not affiliated with Anthropic or with any of the AI tools named above; their names belong to their owners.
