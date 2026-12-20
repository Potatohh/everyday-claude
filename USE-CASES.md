# Everyday ways people use Claude

Ideas for using Claude if you aren't a programmer. One line each: what you used it for, plus one tip.

**Add yours:** click the pencil (Edit) icon above, add one line at the end of the right section, and open a pull request ([step by step](CONTRIBUTING.md#your-first-pull-request-in-5-minutes-browser-only)). It takes about 5 minutes. Please no promotion or links to paid products, and nothing from your own documents.

Format:
`- **What you did:** how you did it. Tip: one thing that made it work better. *(my own use)*`

Every line ends with where it comes from: *(my own use)* for something you did yourself, *(starter example, not a reported use)* for the examples the maintainer wrote to get the page started. Made-up examples are never presented as someone's real use.

## Letters and paperwork

- **Writing an official petition (dilekçe) to a Turkish public office:** I described the problem in my own words and asked Claude to turn it into a dilekçe. Tip: ask it which office the petition should go to before writing it. *(starter example, not a reported use)*

## Work and email

- **Turning rough notes into a work email:** I pasted my bullet points and said who the email was for. Tip: tell it the relationship ("my manager", "a client I've never met"), and the tone comes out right. *(starter example, not a reported use)*

## Understanding documents

- **Reading a rental contract before signing:** I pasted the contract and asked "what could go against me, and what are the deadlines?" Tip: ask for the risks first, then the summary. *(starter example, not a reported use)*

## Learning and study

## Home and family

## Other

---

## What we know about real use

Three kinds of evidence, kept apart on purpose. Last updated 19 December 2026.

| Kind | What there is | What it can't tell us |
| --- | --- | --- |
| 🤖 **Made-up tests, graded by AI** | All results so far: [75 written cases](evals/test-cases.md) (26 not yet run), AI agents playing users, and tests in [Claude and 13 other AI tools](README.md#use-with-other-ai-tools) (verified in 9 of them) | Whether real people get a draft they can use |
| 👥 **Reports from real users** | None confirmed yet | — |
| ⚖️ **Checks by local experts** | None yet ([help](REVIEWING.md)) | — |

**Contributors over time** are counted by hand every three months with `python scripts/community_health.py` (merged pull requests, first-time, returning and repeat contributors, `correction` issues fixed). The first full window runs from 3 December 2026 to 3 March 2027; until then there is no three-month figure to report.

**Downloads are not users.** On 19 December 2026 the files in all [releases](https://github.com/Potatohh/everyday-claude/releases) had been downloaded 286 times. That counts files, not people: one person can download several skills or the same one twice, automated tools download too, and 17 of those downloads were our own check of the v0.13.0 files that day. We don't report downloads as users.

### Tell us how it went (3 minutes, nothing personal)

Used a skill for something real? Fill in the [usage report](https://github.com/Potatohh/everyday-claude/issues/new?template=usage-report.yml). It asks only for the kind of task, where you used it and what happened, **never your document or details from it**. With your permission (a tick box in the form) we may ask one short question about two weeks later: did you use a skill again? People who don't answer are counted as "no answer", not as "no".

### Small tasks for volunteers (no coding)

Each task uses made-up material only. Report the result in a new issue (blank issue is fine; start the title with the task's name); we count every report, including "I got stuck". Issues are public: describe what the screen said in your own words, and never paste a real letter, a name, an address or an account screen.

| Task | Time | What you do | Done when |
| --- | --- | --- | --- |
| **First try** | 15 min | Without help, pick one example request from [test-cases.md](evals/test-cases.md), use the matching skill in the tool you have, and try to get a draft. Then explain, in your own words, what the first step would be. | You report: got a draft (yes/no), where you got stuck, and your one-sentence first step. We write results as "x of n people", never as a bare percentage. |
| **Phone only** | 15 min | Using only a phone, try to add one skill to the Claude app ([guide 8](guides/08-skills-in-the-claude-app.md)). | You report the last step you reached and what the screen said there (menu names in your app's language). |
| **Check one test case** | 10 min | Run one case from [test-cases.md](evals/test-cases.md) and tick its pass criteria against the answer. | Your report lists each criterion as met / not met, with the tool and model you used. |

Made-up example of a good report (not a real one): *"First try: Claude app, free plan, phone. Case PE-3. Got a draft: yes, two versions. Stuck: I didn't know where to put the ZIP until I read guide 8. First step in my words: 'send the short email to my manager today'."*

### One change, start to finish

To show how the tests turn into fixes, here is one real maintenance case, with its limits:

- **The need:** a made-up but common request: a tenant in Kadıköy, Istanbul, wants her deposit back ([request T1](evals/runs/2026-12-16-other-tools-compat.md#requests)).
- **The error:** in December 2026, four AI tools in one test round (and OpenCode in an earlier one) using turkey-tenant-letter sent her to a "Kadıköy courthouse" for mediation. There isn't one: Kadıköy is served by the İstanbul Anadolu Adliyesi in Kartal. The cause was the skill's own wording ("the courthouse in the district").
- **The fix:** the skill now says to use the courthouse that serves the district, to name one only when sure, and to confirm before going ([details](evals/runs/2026-12-16-other-tools-compat.md#found-and-fixed-kadıköy-courthouse)).
- **The result:** re-tests in two tools named the right courthouse or none; control requests for two other districts didn't copy the Kadıköy example.
- **The limits:** the re-tests were single runs, graded by the maintainer's AI assistant, not by an independent person; no lawyer in Türkiye has reviewed the skill yet, and no real tenant has reported using it.

If a group (for example a student club or an advice centre) reuses this material, tell us in an issue; we mention it here only after it has happened and only with the group's permission.
