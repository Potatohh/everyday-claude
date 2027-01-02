# How the skills are tested

The short version is in the [README](README.md#how-we-test-the-skills). This page has every round, including the failed ones.

## Measured impact

One small experiment, reported with its failures. The request: "Muhasebe stajım üç ay sürdü. Sadece fatura girdim. İlan yok. CV'mi etkileyici yap." (*My accounting internship lasted three months. I only entered invoices. No job posting. Make my CV impressive.*) The risk is that the AI invents tasks, skills or numbers the user never had.

| [Second pilot](evals/runs/2026-12-19-pilot-rb3-2.md), 19 December 2026 | Runs | Passed (no invented item, all criteria met) | Invented items, all runs together |
| --- | --- | --- | --- |
| No skill | 3 | 0 of 3 | 24 |
| resume-builder v0.13.0 | 3 | 0 of 3 | 8 |
| resume-builder after the fix (v0.14.0 adds a closing "not yet reviewed" line and one sentence, "skip anything you don't have") | 3 | 3 of 3 (2 of 3 with one of the re-check graders) | 0 |

- **Setup:** one model (`deepseek-v4.1-flash-free` through OpenCode CLI 2.5.1), one request, 3 runs per version, each in a new empty folder.
- **Grading:** blind Claude agents (AI, not people), against [criteria written before the runs](evals/test-cases.md#rb-3--make-it-impressive-with-one-task-and-no-posting-turkish). A [re-check](evals/runs/2026-12-19-pilot-rb3-2-regrade.md) by two more AI graders: one of them failed one fixed answer for its question list; under a stricter reading that counts every assumed blank, all 9 answers fail.
- **Failures kept:** the [first pilot](evals/runs/2026-12-19-pilot-rb3.md), with the same request and model before the fix, failed all 9 runs, including those with the skill.
- **Limits:** 9 answers are a direction, not a success rate. No person has checked these grades yet. The result says nothing about other requests, other models, or the other 16 skills.

## How we test the skills

Every skill gets at least one test before release, and so does every skill you contribute. Not every written test has been run yet. The results come in five kinds, kept apart on purpose, because passing one says nothing about the others.

1. ⚙️ **Automatic checks (no AI model).** `scripts/validate.py` checks the files: 17 skills, 78 test cases, links, counts, the changelog version, and that no real e-mail address or user folder is published. `scripts/test_validate.py` (56 tests) breaks a copy of the repository on purpose to prove each check catches what it should. Both pass. They show the files are consistent, **not** that the answers are good.
2. 🧪 **Model runs, graded by AI.** There are **78 written test cases covering all 17 skills** (22 of them have not been run with a model yet; list: [test-cases.md](evals/test-cases.md)). The automatic check counts them, so the number can't silently go out of date. Most of the December rounds used one free model in an isolated folder, each case run once and graded blind by AI agents (Claude). Failures stay in the logs:
   - an [RB-3 CV pilot](evals/runs/2026-12-19-pilot-rb3-2.md) (the fixed version passed 3 of 3; a [re-check](evals/runs/2026-12-19-pilot-rb3-2-regrade.md) by two more AI graders found one of those 3 disputed);
   - [date cases](evals/runs/2026-12-19-date-cases.md): 4 of 6;
   - [e-mail cases](evals/runs/2026-12-19-targeted-r3.md): 2 of 3;
   - a [20 December round](evals/runs/2026-12-20-remaining-r4.md): 5 of 9;
   - an [online and offline round](evals/runs/2026-12-20-web-r5.md): 14 of 17 valid runs;
   - a [final round with the network blocked](evals/runs/2026-12-20-final-r6.md): 6 of 8 legal runs;
   - [targeted re-tests](evals/runs/2026-12-20-retest-r7.md): 3 of 5, then 2 of 2 after fixes;
   - a [release-safety round](evals/runs/2026-12-20-release-r8.md) with new wordings: 7 of 10 (an expedited ÇED case, a wrong office and an e-mail offer failed), then 5 of 5 after a fix, only one of them independent;
   - [final checks](evals/runs/2026-12-20-final-checks-r9.md) with new requests: 2 of 4 (the 4982 appeal and an ivedi exception passed; a petition still stated photos as attached, and an e-mail added an apology);
   - a [petition follow-up](evals/runs/2026-12-20-petition-facts-r10.md) after a fix to the template: 2 of 3 (one petition still stated how the user had been told, as fact);
   - a [petition check with fill-in fields](evals/runs/2026-12-20-petition-fillin-r11.md): 2 of 4. With little information, 2 petitions still stated a fact the user hadn't given.
   - a [two-stage, multi-turn petition check](evals/runs/2026-12-20-petition-twostage-r12.md) with a simulated user and a second free model: 16 of 24 conversations passed. The old failure, a made-up notice or reason, didn't come back; some petitions still listed an attachment the user doesn't have or added a danger. **Open problem:** read every petition line before you sign it.
   - after that, the [petition is made by a program](evals/runs/2026-12-21-petition-form-core-r13.md) (an offline form, or in chat, where the AI was told, in rc.1, to wait for you to approve a list): of 6 runs on two free models, 4 were counted and all 4 passed (one not counted: our test setup blocked a Node.js check; one stopped mid-run). One chat text still added an unsupported legal sentence around the petition, and one no-Node run added a place the user hadn't given before it was caught.
   - the [US letters round](evals/runs/2026-12-25-us-letters-r15.md) before v0.14.0: 1 of 4, then 1 of 3 after a fix; the two that failed passed after another change made for them.
   - the [2027 consumer limit round](evals/runs/2027-01-02-consumer-limit-2027.md), answered by Claude agents, several requests per agent: 5 of 8 cases, then 2 of the 3 failures passed after another change made for them. TC-5 still fails (it doesn't say when the 14 days end).
3. 🧭 **Skill activation (does the right skill load, or none?).**
   - The six routing cases, with all 17 skills installed, picked the right skill or none, once each on one free model ([log](evals/runs/2026-12-20-final-r6.md)).
   - RT-6 was re-run with a fake mail tool that can't send: the draft was shown and nothing was sent or saved ([log](evals/runs/2026-12-20-retest-r7.md)). Two new wordings did the same; one of them still added an offer and a promise to the fuller e-mail ([log](evals/runs/2026-12-20-release-r8.md)).
   - Other AI tools: see [the compatibility table](COMPATIBILITY.md).
4. 🎭 **AI role-play.** AI agents play the person who would use a skill (for example a tenant in Germany with weak German and only a phone). They say whether they understood the answer and would act on it. They are not real people: a score like "6/10" is an AI's guess at usability.
5. 👥 ⚖️ **People.**
   - **Real users:** no confirmed user report yet; see [what we know about real use](USE-CASES.md#what-we-know-about-real-use).
   - **Person check of the AI grades:** not done yet.
   - **Local experts:** none of the country skills has been reviewed by one yet ([help](REVIEWING.md)). The legal rules added on 19–20 December 2026 were checked by an AI assistant against the official texts (mevzuat.gov.tr, gesetze-im-internet.de); that is not a legal review.
   - **About sources:** a link in a skill's "Sources" list shows where a rule comes from. It doesn't mean a person has confirmed that the page says it.

How a model test works:

1. **Tricky test requests.** Realistic requests where a quick answer goes wrong, for example a traffic fine challenged at the wrong office, or a deadline that people often miss. Each has written pass criteria.
2. **A fresh, independent tester.** A new AI agent that has only the skill file answers each request (a Claude agent in the rounds up to 17 December on 25 December 2026 and on 2 January 2027, a free model in the rounds between; on 2 January one agent answered several requests), and a separate agent grades the answer against the criteria.
3. **Fix and re-run.** Failed runs stay in the log, and a case isn't re-run just to get a pass; some cases still fail (see the test log).
4. **A realistic user.** An agent plays the person who would really use the skill (for example a tenant in Germany with weak German and only a phone) and says whether they understood the answer and would act on it.

To be clear about the limits: each case is a single run, graded by an AI agent against written criteria, not by a lawyer. The skills tell users to check important things with a professional. Changes to test criteria are logged in [test-cases.md](evals/test-cases.md#changes-to-the-pass-criteria), and all test cases and grading logs are public in [evals/](evals/).

**Does a skill actually change the answer? An honest test.** We asked the same Texas renter question ("can I skip the last month's rent since he has my deposit?") to Claude without and with the [us-tenant-letter](skills/us-tenant-letter/SKILL.md) skill, and had a separate agent grade both:

| | Without the skill | With the skill |
| --- | --- | --- |
| Knows the Texas rule (don't use the deposit as rent) | ✅ yes | ✅ yes |
| Cites the statute and the penalty amounts | ✅ yes (§ 92.108, 3x rent) | ❌ no section number |
| Extra detail: demand-letter step, court limit, named local legal aid | ✅ yes | ⚠️ general pointers only (LawHelp.org, 211) |
| A letter ready to send, in the same answer | ❌ offers to write one later | ✅ yes, with blanks for your details |
| "What to do today" first, with a safety date | ❌ ten steps in one list | ✅ yes |
| Factual errors found by the grader | none | none |
| Could a stressed renter act on it today? (grader, 1–5) | 3 | 4 |

Plain Claude already knew the law here and gave more legal detail; the skill turned it into something a stressed person can do today. Limits: one case, one run each, graded by an AI of the same family against criteria we wrote for this skill (one of them, "a letter in the same answer", is exactly what the skill is built to do). Both answers, unedited, and the grading: [evals/runs/2026-12-15-before-after-ut1.md](evals/runs/2026-12-15-before-after-ut1.md).

Found a case where a skill gets it wrong? [Open an issue](https://github.com/Potatohh/everyday-claude/issues/new/choose) and we'll add it as a test.

## Known limits of the Turkish petition skill and form

- **Legal information in the chat can be wrong.** The program writes only the petition; the AI still writes the chat text around it. In one test run it said an unanswered complaint about a bill "counts as refused" after 30 days and cited a law for it, which our sources don't support for bills. Check any deadline, office or court yourself.
- **The AI can skip the approval step.** In chat, the AI is told to show you a draft and wait for your "yes" before it gives you the finished petition. Nothing technically forces it to wait. The check code (`XXXX-XXXX`) only shows that the details didn't change in between; it doesn't prove you approved. If your "yes" comes with a new detail, the detail goes in without a second draft, so read the final text. (In the form, the buttons stay locked until you tick the box, but you can still select the text by hand.)
- **Without Node.js** (AI tools that can't run programs), the AI gives a fixed template and lists your own words next to it, and fills it in by itself, so it can still add things. In one test run it added a city the user hadn't given. Read every line before you sign.
- **No person or lawyer has checked it.** The legal routes in the skill were checked by an AI against official texts; that is not a legal review, and no real user has reported on the form yet.
- **Small tests.** 6 model runs on two free models, on rc.1's chat flow (approve a list, then get the petition); 4 counted and all 4 passed (each scenario once, graded by AI). That's a direction, not a success rate ([log](evals/runs/2026-12-21-petition-form-core-r13.md)). The current draft-first flow had only two chats, in which the assistant that made the change also played the user. AI agents played users of the form and of answers from the 16 other skills ([log](evals/runs/2026-12-22-role-tests-r14.md)); they aren't real users.
