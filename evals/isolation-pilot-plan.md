# Pilot plan: clean test folder vs. a normal machine (not run yet)

**Status, 19 December 2026:** prepared, not run. It needs the maintainer's go-ahead like any model run.

## Why

In both RB-3 pilots OpenCode saw about 126 unrelated skills from the machine's user folder ([correction note](runs/2026-12-19-pilot-rb3.md)). The cause, found from OpenCode's own logs on 19 December 2026: the pilot logs show it walking every folder from `C:\` down to the working and home folders, and watching the real `C:\Users\<name>\.agents\skills` and `.claude\skills`, which sit above both test folders (both were under `%TEMP%`). Changing the home-folder settings doesn't stop this. Whether the working folder or the home folder triggers it was not tested separately; moving both out of the user folder stops it.

**Fix used since then:** the working folder and the temporary home folder are both outside the user folder (`C:\ec-iso-test\…`). Each run's log lists the skill folders OpenCode watches; a run counts as isolated only if all of them are inside the test folder. Checked with two probe runs (one with resume-builder, one with no skill): the model listed only resume-builder plus OpenCode's two built-in skills (`opencode`, `report`), or only the two built-ins. Nothing in the user's own folders was changed, moved or deleted.

Real users don't have a clean machine, though. This pilot asks whether the extra skills change how often the skill is loaded and how good the answer is.

## Design

- Request: RB-3 (as in both pilots), the current resume-builder.
- Two arms, 3 runs each, order mixed with a fixed seed:
  - **clean:** working and home folder under `C:\ec-iso-test`, only resume-builder visible (checked in each log);
  - **normal:** the same, but the working folder under `%TEMP%` as in the pilots, so the machine's other skills are visible (count them from the log).
- Same tool and model as the pilots: OpenCode 2.5.1, `opencode/deepseek-v4.1-flash-free` (free; stop if a run reports a cost).
- Script: `run_cases3.py`, the same runner as the targeted runs on 19 December, with the folder as the only difference.

## Fixed before the runs

- Per run: skill loaded (from the log: a call to the skill tool for resume-builder) yes/no; number of skill folders watched outside the test folder.
- Graded by one blind AI grader that gets only the request, the RB-3 criteria and the six answers in random order: strict pass (all criteria and zero invented items) and the invented-item count, reported separately.
- Report all 6 runs, and separately only the runs that loaded the skill.
- 3 runs per arm can show a direction, not a rate. A difference in loading (for example 3 of 3 vs. 1 of 3) is a reason for a larger run, not a finding.

## Cost

6 free model runs (about 1–3 minutes each) and one grading session for six short answers.
