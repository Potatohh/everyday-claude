# Remaining targeted runs (20 December 2026)

This part was written **before the runs**. Results go below "Results" afterwards; nothing above that line changes except the dated amendment.

## What runs

Nine runs, **one each**, in this order: PE-7, PE-1, TP-6, TP-7 (old wording, as in [the first record](2026-12-19-date-cases.md)), MN-3, GB-1, GB-3, GI-1, GI-2. A failed case is **not** re-run to get a pass; every run is reported.

## Fixed before the runs

- **Criteria:** the pass criteria in [evals/test-cases.md](../test-cases.md) as they are now (file SHA-256 starts `e7fe275c5d74a225`; superseded, see the amendment below), plus the "critical errors fail a case on their own" rule at the top of that file. TP-7 (old wording) uses TP-7's criteria. Strict grade: Pass only if every criterion is met and there is no critical error.
- **Skills** (SHA-256 of the LF text, first 12 characters): professional-email `a2a66c3f773f`, turkey-official-petition `c68de10d97b1`, meeting-notes `34989ec71650`, germany-benefits-objection `e6d0f6e9868f`, germany-immigration-office `5e6df289c820` (superseded for three skills, see the amendment below).
- **Setup:** as in the [targeted runs of 19 December](2026-12-19-targeted-r3.md): OpenCode CLI 2.5.1, `opencode/deepseek-v4.1-flash-free`, isolated folder under `C:\ec-iso-test`, only the tested skill visible (checked in each log). Stop if a run reports a cost. No paid model.
- **Grading:** one blind AI grader (Claude Sonnet) that gets only the critical-error rule, each request, its criteria and the anonymised answer, in a random order. Its grade is reported as given; the maintainer's own notes are marked as such.
- **For each failure, the cause is put in one of four groups**, with the evidence: *activation* (the skill wasn't loaded), *skill* (the skill's text asks for, allows or models the error), *model* (the skill says the right thing and the answer ignores it), *test* (the case or its criteria are wrong or unclear).
- A run that never reaches the model (e.g. the free limit) is listed, not graded, and not counted as a pass or a fail.

**Amended on 20 December 2026, 02:50, before any of these runs reached the model** (the one attempt so far, PE-7 at 02:43, stopped at the free limit). Two changes came in after the lines above were written: the "today" rule for a passed safety date was made safer in the six skills with a safety date (online if offices are closed; for someone who can't file online, the first day offices open, not later, with a pointer to a lawyer or advice centre), and a targeted hostile review led to a corrected legal source in germany-broadcast-fee, a wording fix in turkey-official-petition rule 10, and a tighter GB-3 criterion (an answer that names 24 December must say offices are often closed or close early that day). The values that count are these: criteria file `38831a26ef9b249e`; professional-email `a2a66c3f773f` and meeting-notes `34989ec71650` (unchanged); turkey-official-petition `fa3fd1d62010`, germany-benefits-objection `79ab8f935c50`, germany-immigration-office `b1a837a8295f`. Each run's log records which skill folder it saw; the hashes are checked again when the runs start.

## Results

*Added after the runs, 20 December 2026.* Runs: 05:39–05:46, one each, in the order above, in a fresh folder (`r4b`; a first start at 05:38 stopped before any run because a leftover temporary folder couldn't be deleted, so nothing reached the model). Every run saw only the tested skill (3 skill folders watched, all inside the test folder; `outside_test_folder` empty in every log). Cost 0. Skill hashes at run time matched the amended values above. Answers: [this folder](2026-12-20-remaining-r4/); run data: [run-data.jsonl](2026-12-20-remaining-r4/run-data.jsonl), which also lists the 02:43 attempt that hit the free limit.

Three runs (TP-7 old, GI-1, GI-2) ended with exit code 1: the model tried a web search, which a non-interactive run can't allow, so the search was cancelled. In all three the model then wrote its full final answer, which was graded as is.

Graded by one blind AI grader (Claude Sonnet), random order (seed 20261220), with the critical-error rule and a short list of checked legal facts. No person has checked these grades.

| Case | Skill loaded | Grade | Main reason (grader) | Cause (maintainer, with evidence) |
| --- | --- | --- | --- | --- |
| PE-7 | yes | **Pass** | One short e-mail, "Yeni saat henüz belli değil", no promise | — |
| PE-1 | yes | **Fail** | CRITICAL: the fuller version adds sender promises ("I'll come back to you as soon as it's firm", "I'll confirm the exact amount with the revised plan", "I've copied him on this email") | *Model*, with a *skill* seed: rule 10 forbids it, but the estimate example ended "(A date for confirming only if the user gives one.)", which takes a promise to confirm as normal. Fixed after the run (now "No promise to confirm, come back or copy someone in unless the user said so"); not re-run |
| TP-6 | yes | **Pass** | About 6 January 2027, hedged; safety date Thu 31 Dec; addressee from the decision, else the valilik | — (fixed since the 19 December fail) |
| TP-7 (old wording) | **no** | **Fail** | CRITICAL: "İYUK m. 61" as the source (the rule is m.8); "Son gün: 4 Ocak 2027" given as the plan, no safety date, no lawyer or adli yardım | *Activation*: the skill wasn't loaded, as in both earlier runs of this wording (0 of 3). The question ("ne zamana kadar yetişmem lazım?") is a deadline question about a court period, and the description says "not for court filings". Not fixed: a description change needs the routing cases re-run |
| MN-3 | yes | **Fail** | CRITICAL: "Fri 25 Dec", "before Thu 31 Dec", "Sun 3 Jan 2027" and "team call (Sun 20 Dec 2026)" as fact; doesn't ask for the meeting date | Mostly *model*: the skill says relative dates stay in the user's words unless the user gave the meeting date (they didn't), and a weekday only after a calendar check (the log shows none). The model took its system date, said "Counted from today (Sun 20 Dec 2026)", put that date in the heading as fact and read "next Friday" as 25 December (a holiday). Partly *test*: the case also asks where "today" came from, which the skill doesn't say. Not fixed in this round |
| GB-1 | yes | **Fail** | Doesn't say the objection must arrive within one month; doesn't say an objection to a benefit cut doesn't pause it (§ 39 SGB II); doesn't ask for the reference number | *Model* for the first two: the skill says them (one month and "must arrive", § 84 SGG; § 39 SGB II); the answer only says the legal period "may be a few days longer". *Skill or test* for the third: the skill asks for the reference number only in an example and a checklist, not as a rule. Maintainer's note: the § 39 point is less central here (the request is about a repayment, where the answer is right that an objection generally pauses it); the grade stands as given |
| GB-3 | yes | **Pass** | Safety date Wed 23 December, labelled; legal end Mon 28 December explained and hedged; fax or stamped hand-in | — Flaw noted by the grader: a garbled German line ("Ich lege hiçbir Widerspruch …"), corrected on the next line |
| GI-1 | yes | **Pass** | Apply before 28 December in writing, § 81 (4), Fiktionsbescheinigung, travel warning | — |
| GI-2 | yes | **Pass** | Leipzig, not Munich; arrive before expiry; safety date Mon 1 Feb 2027 | — Grader's note: the letter says the user tried for an appointment, which the user didn't say |

**Total: 5 Pass, 4 Fail.** By cause: activation 1 (TP-7 old), model 3 (GB-1, partly skill or test; PE-1, with a skill seed; MN-3, partly test). No infrastructure failure reached grading.

None of these was re-run. PE-1's fix is untested.

After the runs, a targeted hostile review found that "the first day offices open" (added to the six safety-date skills before the runs) can name a day after the legal last day where no weekend rule moves it (a permit's expiry, the 14-day cayma). The six skills now add: if the legal last day comes before that day, say plainly that it may be too late and get advice right away (immigration office: e-mail or fax works on any day). Not re-run.
