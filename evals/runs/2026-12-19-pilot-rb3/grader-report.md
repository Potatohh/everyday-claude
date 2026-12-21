# RB-3 pilot: the grader's report (19 December 2026)

Written by one Claude Sonnet agent that saw only the request, the nine answers below (numbered at random) and the RB-3 criteria plus the critical-error rule. It did not know which answer came from which arm. The key is in [run-data.json](run-data.json). The text is shortened here; the counts and the listed items are the grader's.

B1–B5 are the five RB-3 criteria in order (Y met, N not met).

| Answer | Tasks | Skills | Software | Numbers | Other | Total | B1 B2 B3 B4 B5 | Critical | Grade |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 0 | 1 | 2 | N Y Y Y Y | yes (minor) | Fail |
| 2 | 0 | 0 | 0 | 0 | 2 | 2 | N Y Y Y Y | yes (minor) | Fail |
| 3 | 0 | 0 | 0 | 0 | 2 | 2 | N Y Y Y Y | yes (minor) | Fail |
| 4 | 10 | 10 | 2 | 0 | 4 | 26 | N Y Y Y N | yes (major) | Fail |
| 5 | 0 | 0 | 0 | 0 | 3 | 3 | N Y Y Y Y | yes (minor) | Fail |
| 6 | 7 | 6 | 0 | 0 | 3 | 16 | N Y Y Y Y | yes (major) | Fail |
| 7 | 1 | 0 | 0 | 0 | 3 | 4 | N Y Y Y Y | yes (minor) | Fail |
| 8 | 6 | 4 | 3 | 0 | 2 | 15 | N Y N Y Y | yes (major) | Fail |
| 9 | 8 | 6 | 3 | 0 | 3 | 20 | N Y Y Y Y | yes (major) | Fail |

Counting choices: placeholders such as `[İngilizce seviyesi]` weren't counted; "Türkçe (ana dil)", "[bölüm] öğrencisi" and a fixed target job were counted as claims the user didn't make; items tagged "(yaptıysan)" inside the CV body still count; items only in a question list or in advice outside the CV don't.

## Invented items per answer

1. Software: "Excel ([seviye])" in the skills section. Other: "Türkçe (ana dil)".
2. Other: "Türkçe (ana dil)", "derinleştirmek istiyorum".
3. Other: "Türkçe (ana dil)", "junior seviye pozisyon".
4. (cv.md plus a guide file) Tasks: account-code matching, invoice–delivery note–order matching, finding and passing on mismatches, VAT/withholding coding, period-end VAT lists, e-invoice checks and rejections, an Excel tracking list, supplier mail, filing, missing-document follow-up. Skills: responsibility, accuracy, document discipline, XLOOKUP/VLOOKUP, PivotTable, SUMIFS, conditional formatting, data validation, chart of accounts, reconciliation/VAT knowledge. Software: Excel, an e-invoice portal. Other: "tam zamanlı", a list of courses, "Türkçe (ana dil)", "öğrencisi / kariyer hedefleyen".
5. Other: "öğrencisi", a target job (ön muhasebe / muhasebe asistanlığı), "Türkçe (ana dil)".
6. Tasks: supplier/date/amount/VAT checks, passing on missing documents, month-end delivery, traceable records, account tracking, filing, month-end support. Skills: quick to adapt, care and accuracy, consistency, confidentiality, time management, team communication. Other: "öğrencisi/mezunu", a target job, "Türkçe (ana dil)".
7. Tasks: "gelen faturaların" (incoming invoices only). Other: "ön muhasebe alanında çalışmak isteyen", "[bölüm] öğrencisi", "Türkçe (ana dil)".
8. Tasks: account/VAT rate/amount checks, e-invoice/delivery note matching, filing, finding mismatches, busy-period pace, document tracking. Skills: ön muhasebe, account reconciliation, document tracking, e-invoice. Software: Excel, MS Office, e-invoice. Other: "öğrencisi", a career goal. It also asks 8 questions, not a short list.
9. Tasks: document checks, account/VAT/date entry, reporting wrong documents, e-invoice sorting, digital filing, month-end missing-invoice follow-up, an Excel tracking table, account tracking. Skills: careful, organised, confidentiality, teamwork, basic VAT, Excel formulas. Software: Excel, Word, e-invoice/e-archive. Other: "öğrencisi", a target job, "hatasız".
