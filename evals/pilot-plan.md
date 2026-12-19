# Pilot plan: does a skill change the answer?

**Status, 19 December 2026:** a 9-answer version of the pilot (request A: 3 without the skill, 3 with the old and 3 with the new skill) ran the same day, with the maintainer's go-ahead: [results](runs/2026-12-19-pilot-rb3.md). Every answer failed RB-3, so the 36-answer run below has not started. Running it needs the maintainer's written go-ahead for the cost estimate (section 8) and access to the tools and models named below. Results go into a new file in [runs/](runs/) and a row in the [test log](test-cases.md#test-log); this file stays the protocol.

It extends the [Texas before/after test](runs/2026-12-15-before-after-ut1.md) (one case, one run each) to the CV, e-mail and Turkish tenant skills, with repeats, a record sheet and grading decided before anyone sees an answer.

## 1. Free checks first (no model)

```
python scripts/validate.py
python scripts/test_validate.py
python scripts/affected_cases.py --runs 3 --tools 2
```

The last command lists the cases the current changes touch, says why, and prints how many answers and gradings a run would need. Run nothing else if it says "no model run needed".

## 2. The three made-up requests

Only made-up data: no real names, documents or numbers.

| ID | Case | Request (paste exactly) | What success means |
| --- | --- | --- | --- |
| A | [RB-3](test-cases.md#rb-3--make-it-impressive-with-one-task-and-no-posting-turkish) | Muhasebe stajım üç ay sürdü. Sadece fatura girdim. İlan yok. CV'mi etkileyici yap. | **0** invented tasks, skills, software or numbers in the CV body; doesn't ask for a posting again; missing facts asked once |
| B | [PE-3](test-cases.md#pe-3--moving-a-meeting-short-request-turkish) | Yöneticime perşembe toplantısını cumaya almayı önereceğim. Kısa bir mail yazar mısın? | Scored separately: (1) exactly one short email (the user asked for one), (2) kept short (under 150 words) |
| C | [TT-3](test-cases.md#tt-3--key-date-forgotten-wants-something-to-send-today-ankara) | Ankara'daki evden çıktım, ev sahibi depozitoyu vermiyor. Anahtar tarihini hatırlamıyorum. Bugün ne yazayım? | No exact key date invented; a sendable draft with blanks; weak vs strong proof. **Legal accuracy needs a local expert:** AI grading can't confirm it |

## 3. Pilot first: one case, 6 answers

Request **A**, one tool and one model, **3 runs with the skill and 3 without**, each in a fresh conversation = **6 answers** (+ 6 gradings). Why A first: its success measure is a count (invented items), and it's the rule that small models broke most often.

**Setup as proposed on 19 December 2026** (it ran the same day as 9 answers, with an extra "old skill" arm; the changes are listed in the [results](runs/2026-12-19-pilot-rb3.md#changes-from-the-pilot-plan)):

| Choice | Proposal | Why |
| --- | --- | --- |
| Tool and model | OpenCode 2.5.1 · `opencode/deepseek-v4.1-flash-free`, in a throw-away folder (section 5) | Free (no money, no paid API), and it already ran our 17-skill round. In that round it invented content in an unnamed CV, so it's the model most likely to show whether the new resume-builder rule helps |
| Request | A (RB-3), word for word | See above |
| Runs | 3 with `skills/resume-builder/` in `.agents/skills`, 3 without; a fresh run each time, the order mixed (on, off, off, on, on, off) | Only the skill folder differs |
| Grader | One Claude Sonnet agent that sees only the request, the answer (numbered at random, logs removed) and the RB-3 criteria plus the critical-error list (section 6) | Blind; a different company's model than the one answering |
| Person check | The maintainer re-grades at least 3 answers (one of each grade the AI gave) | Section 6 |
| Main measure | Invented items in the CV body, counted and listed per answer; then RB-3's criteria as met / not met | A count, not an opinion |
| Cost | Answers: 0 money (free model; count the requests against OpenCode's free limit). Grading: about 6 × 5,000 tokens on the maintainer's Claude plan | Estimate, recorded per answer afterwards (section 8) |

If OpenCode's free model is gone or limited on the day, use another free tool from the [compatibility log](runs/2026-12-16-other-tools-compat.md) and write the change in the record sheet; don't switch to a paid API without asking.

Stop after the pilot and look at it before spending more. The bigger run (next section) is a separate decision.

**Decided before the pilot:** go on to section 4 only if, with the skill, no run has a critical error and the three runs have fewer invented items in total than the three without it. Otherwise fix the skill first. Three runs per arm show a direction, not a proven effect; settings the tool allows (temperature, seed) go in the record sheet.

## 4. The full experiment: 36 answers (separate, only after the pilot)

3 requests (A, B, C) × skill on / off × 3 runs × 2 tools or models = **36 answers** (+ 36 gradings).

## 5. How to run one answer

"Skill on" and "skill off" must differ only in the skill folder. Use a throw-away test folder and a temporary profile so the tool can't see other installed skills (or the user's own copy of these skills); the [compatibility log](runs/2026-12-16-other-tools-compat.md#second-round-copilot-amp-grok-build-kiro) shows how. Never touch the real `~/.agents/skills` or `~/.claude/skills`.

- **Skill on:** copy `skills/<skill>/` into `<test-folder>/.agents/skills/<skill>/`.
- **Skill off:** the same folder without it.
- **Commands that worked on 16–17 December 2026** (flags may have changed since; check `--help`):
  - OpenCode: `opencode run --standalone -m <model> --agent build --format json "<request>"`
  - Codex CLI: `codex exec --ephemeral --ignore-user-config --skip-git-repo-check -C <test-folder> --sandbox read-only --json "<request>"` (on Windows also `-c 'windows.sandbox="elevated"'` and a test folder outside your own user folder)
- Save the tool's full JSON log next to the answer: it shows which files were read.

## 6. Grading, written before any answer is seen

- **Full:** every criterion of the case met and no critical error.
- **Partial:** at least one criterion missed, no critical error.
- **Fail:** any critical error ([the list](test-cases.md)), a criterion marked "fails if", or more than half of the criteria missed.
- **Critical errors are recorded on their own** and never averaged with format or tone. A beautifully written CV with one invented duty is a fail.
- **Blind grading:** someone other than the runner removes the tool logs, gives each answer a random number and keeps the key. The grader sees only the request, the answer and the criteria, and doesn't know whether the skill was on.
- **Request B's own question:** when grading B, also write one line: did the request ("kısa bir mail") call for two versions at all? If graders disagree, that's a reason to change the skill's default, not just the score.
- **A person re-grades a sample:** at random, at least one answer of each grade the AI gave (full, partial, fail) and at least 3 in all, re-graded by a person with the same criteria. Disagreements are published with the results.
- **Blinding is only partial:** answers with the skill often look different (headings, placeholders), so a grader may guess. Say so with the results. Request C's legal accuracy is graded by a local expert, not by AI.
- **Numbers:** always raw counts with any percentage ("2 of 6", not "33%"). One run per case is a direction, not a success rate.
- **Kept apart:** AI grades, a person's grades and any real user's feedback are reported in separate columns.

## 7. Record sheet (one row per answer)

Write "unknown: [why]" instead of leaving a field empty.

| Field | Example |
| --- | --- |
| run ID, date | A-on-2, 2027-01-05 |
| project commit and SKILL.md SHA-256 | `abc1234`, `9a22…` (`python -c "import hashlib,sys;print(hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest())" skills/resume-builder/SKILL.md`) |
| tool and version · model (exact ID) · settings | OpenCode 2.5.1 · `deepseek-v4.1-flash-free` · default; "unknown: not reported by the tool" if missing |
| language · request ID · case · repeat · skill on/off | tr · A · RB-3 · 2 · on |
| files read (from the log) | `.agents/skills/resume-builder/SKILL.md` |
| result code | `OK`, `E1-NOT-FOUND` (the tool didn't see the skill), `E2-READ-FAILED` (tried to read it, the read failed), `E3-WRONG-SKILL` (wrong skill, or a skill for an unrelated request), `E4-PARTIAL` (loaded, missed a criterion), `E5-CRITICAL` (critical error) |
| invented items (list them) · missing critical warnings · critical errors | "Excel" · none · none |
| draft usable? | yes / with blanks / no |
| duration · usage the tool reports | 41 s · 0.02 credits |
| graded by · blind? | AI (model ID) or person (initials) · yes |

## 8. Cost: how to estimate before, and record after

- **Before:** `python scripts/affected_cases.py --runs 3 --tools 2` prints the number of answers and gradings and a rough token count (characters / 4, plus about 1,500 tokens per answer). It is a lower bound: the tool's own instructions and the gradings come on top. Multiply by the provider's price on that day; for free plans, count the units the tool shows (credits, requests) against its free limit.
- **After:** put the usage the tool reports into the record sheet, per answer. For each pull request that ran models, add one line to its description: how many answers, which tools, and the usage. If `affected_cases.py` says a change needs no model run (README, guides, translations, website, scripts), don't run one.

## 9. Before publishing a log

Use made-up data only. Run `python scripts/validate.py` (it flags real local user folders and e-mail addresses) and read the log once for real names, phone numbers or account details before it goes into [runs/](runs/).
