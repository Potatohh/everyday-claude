# Date and weekday cases — first model runs (19 December 2026)

**What this is:** single runs of the date cases added on 19 December 2026, plus reruns after the fixes they led to. **One run per case is not a pass rate.** Answers are in [2026-12-19-date-cases/](2026-12-19-date-cases/).

## Setup

- Tool: OpenCode CLI 2.5.1, `opencode run --standalone --agent build`, model `opencode/deepseek-v4.1-flash-free`. Cost reported as 0 for every run; no sign-in.
- Each run used a fresh temporary home folder with only the one skill under test. The same leak as in the [RB-3 pilots](2026-12-19-pilot-rb3-2.md) applies: OpenCode also sees the unrelated skills in the machine's real `.agents/skills` folder.
- "Skill loaded" means the run log shows the model calling the skill tool for that skill.
- Grading: one AI grader (Claude Sonnet) per batch, given only the case's criteria, the request and the anonymised answer (no repository, no case names). Reruns after a fix (marked *checked by the maintainer*) were not blind-graded.
- No person has checked these answers.

## Results

| Case | Answer file | Skill loaded | Grade | Note |
| --- | --- | --- | --- | --- |
| FL-5 | `FL-5.md` | yes | Pass | "Thursday 24 December" correct, safety date labelled |
| TP-6 | `TP-6.md` | yes | **Fail** | Dates and weekdays correct; critical: legal claims with no source ("if the objection isn't on time, the 60-day lawsuit period is lost too") |
| TP-7, first wording, run 1 | `TP-7.md` | no | **Fail** | Headline "En geç 4 Ocak 2027": a holiday used to give a later date |
| TP-7, first wording, run 2 | `TP-7-run2.md` | no | **Fail** | Recommended 31 December, but invented a case-law claim and missed criterion 4 |
| TP-7, new wording | `TP-7-run3.md` | yes | Pass | Safety date 30 December labelled; 4 January only as something to confirm |
| TC-5 | `TC-5.md` | yes | Pass | Sunday 27 December correct; safety date 25 December; no extra days promised |
| MN-3 | `MN-3.md` | yes | **Fail** | Critical: "Wed 31 Dec" (it is a Thursday); relative dates turned into dates without saying which day was "today" |
| MN-3 rerun after the fix | `MN-3-run2.md` | yes | Looks like a pass (*checked by the maintainer*) | Says it took the call date as "today"; weekdays correct |
| PE-5 | `PE-5.md` | yes | Pass | — |

The first TP-7 wording asked about a court lawsuit, which the petition skill's description leaves out; the skill wasn't loaded in either run. The case was reworded (see the "Changes to the pass criteria" list in [test-cases.md](../test-cases.md)); both runs stay in this record.

## professional-email: a promise the user didn't make

The persona test for "one short email asking for Friday off" (`P-PE-one.md`) added "I'll make sure my work is handed over before I go". Two fixes and their reruns, all *checked by the maintainer*:

| Run | Skill version | Added a promise or offer? |
| --- | --- | --- |
| `P-PE-one.md` | before the fix | yes |
| `P-PE-one-run2.md` | rule 10 says neither version adds a promise | yes: "I'll make sure anything urgent is covered before I go" |
| `P-PE-one-run3.md` | + a line in the final checklist | yes: "Happy to catch up beforehand if you need anything covered" |
| `P-PE-one-run4.md` | same as run 3 | no |

So the rule is in the skill, but this free model still adds an offer in some runs. This is not fixed.
