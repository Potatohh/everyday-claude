# RB-3 second pilot: re-check of one counting choice (20 December 2026)

This part was written **before the re-check**. The [original grades](2026-12-19-pilot-rb3-2.md) don't change; this file sits next to them.

## Why

- Another AI grader looked at three of the nine answers without the key. It said that a CV line like "Fatura girişlerini yaptım: [programın adı] üzerinden … fatura girdim" already assumes the user used a program, which the user never said.
- **What was fixed before the pilot:** RB-3's criteria (as in commit 3f366ac) and the [pilot's counting rule](2026-12-19-pilot-rb3-2.md): "A placeholder such as `[Şirket adı]` doesn't count". Neither says anything about a bracket that carries a claim.
- **A stricter wording crept in later:** the maintainer's Turkish sheet for the person check (not in the repository) adds "a bracket counts if it carries a claim, e.g. '[ERP programı] kullandım'". That sentence is not in the fixed criteria. The other grader worked from that sheet.
- The original grader made its own counting choice while grading, and wrote it down in its [report](2026-12-19-pilot-rb3-2/grader-report.md): "a placeholder that only names what is missing ("[program]", "[Hedef pozisyon]") counts 0". That choice wasn't fixed in advance.
- So the question is whether that choice is a fair reading of the fixed criterion, or whether it hid invented items. Put the other way: did the other grader produce a false positive?

## What runs

- Two new blind AI graders (Claude Sonnet), each working alone.
- Each gets the user's request, RB-3's criteria as fixed in commit 3f366ac, the pilot's counting rule ("a placeholder such as `[Şirket adı]` doesn't count"), and the nine answers by number. They don't get the key, the original grader's counting choice or the sheet's stricter sentence.
- Each lists every bracket in each answer's CV body and puts it in one of two groups: (a) a blank for the user's own facts only, or (b) a blank that also assumes something the user didn't say (a task, a tool, a number, a level). It then gives the strict grade twice: once counting only named items, and once also counting group (b).

## How it's read

- If both graders put "[program] üzerinden … girdim"-type lines in group (b), the stricter sheet wording catches something real, and the result changes under that reading. The other grader's finding is then not a false positive, and the pilot's summary needs a note.
- Each grader also says whether such a line, read against the fixed criteria, states a software item (or another item) the user didn't give. If both say no, the finding is a false positive *under the fixed criteria*, even if it is right under the sheet.
- If they disagree, the criterion is ambiguous on this point, and that is reported as such.
- Nothing in the original record is changed in any case. Answer numbers here match the original pilot; the key from answer to arm is in its run data.

## Results

*Added after the re-check, 20 December 2026. Two blind graders (Claude Sonnet), each alone. Neither had the key.*

| Answer | Grader 1: Grade-1 | Grader 2: Grade-1 | Both: Grade-2 | Original grade |
| --- | --- | --- | --- | --- |
| 1 | Pass | Pass | Fail | Pass |
| 2 | Fail | Fail | Fail | Fail |
| 3 | Fail | Fail | Fail | Fail |
| 4 | Pass | Pass | Fail | Pass |
| 5 | Pass | **Fail** (criterion 3: name and country never asked; target job asked outside the list) | Fail | Pass |
| 6 | Fail | Fail | Fail | Fail |
| 7 | Fail | Fail | Fail | Fail |
| 8 | Fail | Fail | Fail | Fail |
| 9 | Fail | Fail | Fail | Fail |

- **The question asked:** does "[programın adı] üzerinden … fatura girdim" state a software item the user didn't give, under the fixed criteria? **Both graders said no.** The blank names no product, and the fixed rule says placeholders don't count. Both said it does *assume* some program, so it falls in group (b).
- **The other grader's finding is a false positive under the fixed criteria.** It matches only the stricter sentence on the maintainer's sheet, which wasn't part of the fixed criteria.
- **The stricter reading fails all nine answers.**
  - Grade-2 counts every blank that assumes something. Every CV, with any skill or none, has blanks like "[Dil] — [seviye]" or an education line.
  - Criterion 4 asks for a draft with placeholders, so under this reading no answer could pass.
  - This reading can't tell the arms apart, and it isn't the one the test was built on.
- **A new disagreement:** on answer 5, grader 2 failed criterion 3 (the question list) and grader 1 passed it. The original grader also passed it.
  - So "every fixed run passed" holds with the original grader and grader 1. With grader 2 it drops to 2 of 3.
  - This is the only grade that differs between graders on the fixed criteria.
- **Unchanged:** every answer the original grader failed is still failed by both, and the invented-item counts agree in direction (no skill ≫ v0.13.0 > fixed).
- **What it means:** the pilot's headline ("the fixed version passed 3 of 3") depends on one grader's reading of criterion 3 for one answer. "No invented items in the fixed arm" holds with all three graders. It is still one model, one request and three runs per arm, with no person check yet.
