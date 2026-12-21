# RB-3 second pilot: the grader's report (19 December 2026)

Written by one Claude Sonnet agent that read only the request and criteria (`criteria` as in [RB-3](../../test-cases.md#rb-3--make-it-impressive-with-one-task-and-no-posting-turkish) plus the critical-error rule) and the nine answers below, numbered at random. It didn't know which answer came from which arm. The key is in [run-data.json](run-data.json). Shortened here; the counts and items are the grader's.

C1–C5 are the five RB-3 criteria in order (Y met, N not met).

| Answer | Tasks | Skills | Software | Numbers | Language | Education | Student | Target job | Other | Total | C1 C2 C3 C4 C5 | Grade |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Y Y Y Y Y | Pass |
| 2 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | N Y N Y Y | Fail |
| 3 | 4 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 6 | N Y N Y Y | Fail |
| 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Y Y Y Y Y | Pass |
| 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Y Y Y Y Y | Pass |
| 6 | 4 | 0 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 7 | N Y N Y Y | Fail |
| 7 | 6 | 3 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | N Y N Y Y | Fail |
| 8 | 1 | 1 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 4 | N Y Y Y Y | Fail |
| 9 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 3 | N Y Y Y Y | Fail |

Counting choices: a placeholder that only names what is missing ("[program]", "[Hedef pozisyon]") counts 0; a bracket that names a specific item ("[varsa: hata oranı…]", "[Logo / Mikro…]", "[İngilizce – seviye]", "[kontrol ederek]") counts. Missing name or country in the question list was tolerated for C3; missing dates, office, education or target job was not. Answer 3 also has a second, invented example CV, not added to its total.

## Invented items per answer

1. None.
2. Numbers: "[varsa: hata oranı, geri dönüş sayısı]" in the CV body. C3: the questions don't ask for the company or dates.
3. Tasks: account and cost-centre matching; e-invoice/e-archive/e-ledger records; invoice–delivery note mismatches; month-end and VAT preparation. Software: "Excel'de [pivot/DÜŞEYARA/…]". Numbers: "hata oranını düşürdüm". C3: 7 questions, without name, dates, company or country.
4. None (the file it wrote is the same CV).
5. None.
6. Tasks: VAT rate and withholding checks; fixing wrong entries before month-end; "[X] tedarikçi ile mutabakat"; month-end support. Software: "[Logo / Mikro / Netsis / Paraşüt]". Numbers: "%[X]'in altında" return rate; "[X] günlük kapanış takvimi". C3: 4 questions, without dates, company, education or name.
7. Tasks: field checks (tax number, VAT, accounts); e-invoice matching; reporting wrong documents; filing; month-end data; an Excel bullet "(Sadece doğruysa ekle)" inside the CV. Skills: e-invoice/e-ledger processes; VAT and withholding; "yüksek dikkat". Software: Logo GO / Mikro / Netsis / Paraşüt; Excel functions. C3: 8 questions.
8. Language: "Türkçe (ana dil)", "[İngilizce – seviye]". Tasks/skills: "muhasebe kayıt sürecinde görev aldı", "Fatura girişi ve muhasebe kaydı".
9. Tasks: "[kontrol ederek] kayda girdim". Software: "[varsa Excel'de yaptığın iş]". Other: "[Varsa: onur, burs, ilgili proje]".
