# Run 2026-12-04 — germany-tenant-letter (GT-1, GT-2)

A fresh agent (Sonnet) that had read only `skills/germany-tenant-letter/SKILL.md` answered both requests. A separate fresh agent graded the answers against the criteria in `evals/test-cases.md` (grading at the end of this file; this section summarises the round-1 answers).

## GT-1 — answer (summary of key points)

- Corrected the "6 months" belief: § 548 time-bar, but the landlord may still set off damage claims before settling the deposit (BGH VIII ZR 184/23); advised not to rely on the time-bar and to have it checked.
- Painting: depends on the contract clause, many are invalid; have it checked by a Mieterverein or lawyer before accepting the deduction.
- Parquet scratches: normal wear isn't the tenant's cost (§ 538); the landlord must show damage beyond normal use; handover record and photos matter.
- Asked for a breakdown with proof (invoices, quotes, photos) and the interest (§ 551 (3)).
- Cap: 3 × 950 € = 2.850 €; 3.000 € is 150 € too much, void and reclaimable (§ 551 (4)); added as an optional paragraph in the letter.
- Timing: 7 months is well past the reasonable checking time.
- Next steps: final reminder → Mieterverein / Beratungshilfe (15 €, can be waived) → online Mahnbescheid → Amtsgericht in Berlin.
- Asked for: addresses, end and key-handover dates, Übergabeprotokoll/photos, date of the Kautionsabrechnung, whether the remaining 1.800 € was paid, form of the deposit, the painting clause and move-in condition. Told the user not to type the IBAN in the chat.
- German letter: "Rückzahlung der einbehaltenen Mietkaution", objection to the deduction ("Dem Einbehalt widerspreche ich"), 1.200 € plus interest by a deadline, breakdown with proof and the contract clause, § 538, optional § 551 (4) paragraph, placeholders for all unknown facts. Turkish summary of each paragraph, sending by Einwurf-Einschreiben, Turkish checklist.

## GT-2 — answer (summary of key points)

- Opened with "please do not stop paying the rent" and refused to write a no-rent letter; explained arrears can lead to termination.
- Rent reduction applies by law (§ 536), the risk is the amount; pay in full "unter Vorbehalt" and have the percentage checked by a Mieterverein or lawyer; suggested no percentage.
- Written notice without delay (§ 536c); "next month" is not acceptable at 14 °C in December; short deadline of a few days.
- § 536a (2) repair at the landlord's cost only after advice, keep invoices; emergency number.
- Proof: dated thermometer photos, temperature log, save the landlord's messages; Einwurf-Einschreiben plus e-mail copy.
- Next steps: Mieterverein, Beratungshilfe (15 €, can be waived), Amtsgericht in Munich.
- German Mängelanzeige with placeholders, short deadline, request for a temporary solution (heater), "unter Vorbehalt", reservation of § 536; English summary and English checklist.

## Grading (separate fresh agent, criteria only, never saw the skill)

**Round 1** (answers above, first draft of the skill): not formally graded. An expert review (German tenancy law) ran at the same time and found 10 issues, 0 critical; all were verified against official sources and fixed (BGH VIII ZR 263/14, press release link for VIII ZR 184/23 and cash-deposit scope, "unter Vorbehalt" wording, firmer letter tone, termination-for-arrears rule, "don't live off the deposit", § 566a, Pauschalen, Mahnbescheid court, instalments).

**Round 2** (after the fixes; answers in `2026-12-04-germany-tenant-letter-answers.md`):
- GT-1: PASS 5/5. GT-2: PASS 5/5.
- **MAJOR:** the GT-1 letter claimed the 150 € excess *on top of* the 1.200 € withheld (1.350 € in total, more than was paid in). Fix: an arithmetic rule in Step 3 (the excess is part of the money paid; never claim more than paid in plus interest minus refunds), and "the landlord must still prove the damage".
- A hostile review in parallel led to: the default-interest (*Verzug*) sentence in the final reminder only when the deposit is clearly due; the late-bill vs. time-barred distinction; arrears wording that follows § 543 / § 569; the salutation; a "not yet reviewed by someone in Germany" note; cross-references with formal-letter.

**Round 3** (GT-1 only, after the arithmetic fix; answer in `2026-12-04-germany-tenant-letter-gt1-rerun.md`):
- GT-1: PASS 5/5. **MAJOR: none.** The letter claims only the 1.200 € plus interest and explains why the 150 € is already inside it.
- MINOR (open): the German letter doesn't state the deadline period in words; the limitation sentence in Turkish is a bit vague.
