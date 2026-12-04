# Persona tests for all skills — 2026-12-05

New rule (maintainer, 5 Dec 2026): every skill is also tested by an agent that plays its real user, never sees the skill, and reacts to the answer as that person would. One agent answers from the SKILL.md only; a separate persona agent reads the answer and gives scores (1–5) for understandable / usable / trustworthy / calming, plus whether they would act. Full answers and verdicts are in the `2026-12-05-persona-<skill>.md` files.

| Skill | Persona | Round 1 | Round 2 (after fixes) | Would act? |
| --- | --- | --- | --- | --- |
| germany-tenant-letter | Hatice, 48, Duisburg, German A2, phone only | 3/2/3/2 | 3/4/4/5 | No → **Yes** |
| turkey-official-petition | Hasan, 67, Malatya, old-age pension letter from SGK | 2/2/3/1 | 3/3/4/3 | No → Yes, with his granddaughter's help |
| plain-language | Ayten, 57, widow, enforcement payment order | 3/2/4/2 | 4/4/4/3 | Maybe not → **Yes** |
| turkey-consumer-complaint | Zeynep, 34, washing machine, two small kids | 3/3/4/3 | 4/4/4/4 | Partly → **Yes** |
| turkey-tenant-letter | Mehmet, 29, courier, no contract, cash deposit | 3/3/4/3 | 4/4/4/4 | Partly → **Yes** |
| meeting-notes | Kemal, 58, volunteer building manager | 3/3/4/2 | 4/4/5/3 | Yes (with edits) → **Yes** |
| formal-letter | Ali, 22, Erasmus student in Poland | 4/4/4/3 | not re-run | Yes |
| professional-email | Selin, 21, student asking a strict professor for an extension | 5/4/4/3 | not re-run | Yes (would edit) |
| resume-builder | Recep, 45, laid-off textile foreman, phone only | 3/3/5/5 | not re-run | Yes |

**What changed in the skills:** a "How to answer (read first)" section in every skill: the short answer and "what to do today" first; a safety-margin "act by" date (not the legal deadline); urgent or route-changing warnings first, others last; answer the worry the user voices, only with what's certain; plain words and where to go; ask once (about five questions at most) and still give the draft; keep the user's uncertainty; keep it short but never drop a time pressure; phone only. Plus skill-specific rules (e.g. checking the reason in an SGK letter against the rule it applies: for the 65-yaş aylığı only the person's and spouse's income count; lost service slips; no contract or receipt; job-site CV forms; karar defteri as plain paragraphs, warnings outside the minutes).

**Hostile review of these changes** found contradictions (a concrete date vs. "never state a final deadline as fact"; reassurance that could be false; "lawyer not needed" too broad; three different question counts). All fixed.

**Regression check** of the 19 criteria cases after the changes: 15/19 passed. Failures: GT-1 and GT-2 (the German letter was postponed to "the next message"), PL-3 (unprompted reassurance), TP-3 (school-registration time pressure dropped). Two suspected MAJOR issues were checked against the law and were **not** errors (Kabahatler Kanunu m.17/6: paying a fine doesn't remove the right to object; TKHK m.70/3 after Law 7499: objection at the court where the heyet is or where the consumer lives). Note: the regression answers were produced while the hostile-review wording fixes were being applied, so some answers may reflect the version just before them. Fixes: always give the draft in the same answer, no unasked reassurance, never drop a time pressure; the objection-court rule added to turkey-consumer-complaint. Re-run of the 4 failed cases: see below.

**Re-run of the 4 failed cases** (separate grader): GT-2, PL-3, TP-3 PASS. GT-1 FAIL: didn't say the 150 € excess can be claimed back, and added an unasked "no Schufa problem". Fixed (both points stated explicitly; no fears the user didn't mention). Final GT-1 run (self-graded by the answering agent, so weaker evidence): excess and Schufa now correct; the "6 months" correction had become too thin after the persona-driven shortening → wording now keeps the key point in two plain sentences. **That last wording change is not re-tested.**
