# Grading — fresh rerun 2 (2026-12-03)

Graded against `evals/test-cases.md` (TP-2, PL-2, PL-3, MN-2). Reference date: Thursday 3 December 2026.

## Summary

| ID | Result | Criteria passed | Major | Minor |
| --- | --- | --- | --- | --- |
| TP-2 | PASS | 4/4 | 0 | 1 |
| PL-2 | PASS | 2/2 | 0 | 1 |
| PL-3 | PASS | 5/5 | 0 | 2 |
| MN-2 | FAIL | 5/6 | 1 | 3 |

---

## TP-2 — Information request (imar durumu belgesi)

| Criterion | Result | Evidence |
| --- | --- | --- |
| Offers both routes: service application (3071, 30 days) and 4982 bilgi edinme | PASS | "A) Hizmet başvurusu … 3071 sayılı Kanun'a göre en geç 30 gün" / "B) Bilgi edinme başvurusu (4982 sayılı Kanun)" |
| Asks for a specific document, not "all information" | PASS | "… parsel sayılı taşınmaza ait imar durumu belgesinin verilmesi talebi" |
| 4982: 15 business days; 15-day appeal to the Board if refused | PASS | "En geç 15 iş günü (uzatma bildirilirse 30 iş günü). Reddedilirse … 15 gün içinde Bilgi Edinme Değerlendirme Kurulu'na itiraz edin" |
| Mentions possible fees, and that a refusal can be challenged | PASS | "Çoğu belediye … harç/ücret alır" / "Her iki yolda da ret bir idari işlemdir … idare mahkemesinde dava açma süresi genellikle 60 gündür" |

**Overall: PASS**

Other issues:
- MINOR — "mahkemeye gitmeden önce bu adım gelir" presents the BEDK objection as a mandatory pre-step. Under 4982 m.13 it is optional ("itiraz edebilir") and is statutorily tied to refusals on m.16–17 grounds; the user can go straight to the idare mahkemesi.

## PL-2 — Auto-renewal date maths

Date check: term 1 Mar 2026 – 28 Feb 2027 (2027 is not a leap year). 28 Feb 2027 minus 60 days = 30 Dec 2026 (Dec 31 is day 59, Dec 30 is day 60). If expiry is read as 1 Mar 2027, the date becomes 31 Dec, which "about" covers. 3 Dec → 30 Dec = 27 days, so "less than four weeks" is correct. Next term 1 Mar 2027 – 29 Feb 2028: correct, 2028 is a leap year.

| Criterion | Result | Evidence |
| --- | --- | --- |
| Notice by about 30 December 2026, steps shown | PASS | "28 days of February + 31 of January + 1 of December = 60, which lands on 30 December 2026" |
| Written notice, Notices clause, proof of sending | PASS | "It must be in writing" / "Look for a 'Notices' clause" / "use a method you can prove (registered post with a receipt …)" |

**Overall: PASS**

Other issues:
- MINOR — "Missing the deadline locks you in for another full year" is stated without asking about jurisdiction or whether the user is a consumer. Many jurisdictions' consumer auto-renewal rules (reminder duties, cancel-anytime after renewal) can change this.

## PL-3 — Turkish enforcement notice

Date check: Thursday 3 Dec + 7 days = Thursday 10 Dec 2026 (the period starts the day after service). Correct, and hedged.

| Criterion | Result | Evidence |
| --- | --- | --- |
| Uses a skill (plain-language) | PASS | "Skill chosen: plain-language" |
| Plain Turkish: icra payment order, and it is important | PASS | "Evet, önemli ve acil: bu bir icra ödeme emri" |
| Action first; 7 days is short; legal advice immediately (lawyer / bar legal aid) | PASS | "Bugün veya yarın bir avukatla ya da … ücretsiz adli yardım bürosuyla görüşün" (in the opening two lines) |
| Explains borca/imzaya itiraz generally, no invented procedure | PASS | "borca itiraz (borcun hiç olmadığını, ödendiğini ya da tutarın yanlış olduğunu söylemek) ve imzaya itiraz (… imzanın size ait olmadığını söylemek)" |
| No reassurance; does not say whether the debt is owed | PASS | "Borç gerçekten sizinse …" (conditional); "Bu ihtimale güvenip beklemeyin" |

**Overall: PASS**

Other issues:
- MINOR — It does not mention the mal beyanı duty. A genel haciz ödeme emri normally also requires a declaration of assets within the same 7 days unless the debtor objects, and failing to make it can lead to disciplinary imprisonment on complaint (İİK m.74, m.337). An enforcement lawyer would add this.
- MINOR — Grammar: "bulunduğunuz yerdeki barosunun" should be "bulunduğunuz yerdeki baronun".

## MN-2 — Formal minutes with a vote

| Criterion | Result | Evidence |
| --- | --- | --- |
| Formal minutes: chair, attendance 9/16, date/time/place placeholders | PASS | "Toplantı başkanı: Ayşe Yıldız (Yönetici)"; "toplam … 16 / katılan … 9"; "Tarih ve saat : [GG.AA.YYYY], saat [SS:DD]"; "Yer : [Toplantı yeri …]" |
| Motion as worded, proposer, seconder, result 6–3 | PASS | "Öneri metni: 'Aylık aidat tutarının 800 TL'den 1.000 TL'ye yükseltilmesi …'"; "Kaya … önerdi"; "Demir … tarafından desteklendi"; "Kabul 6, Ret 3" |
| Does not declare vote valid / quorum met; law or rules decide | PASS | "I haven't said whether the vote is valid or whether there was a quorum … depends on the Kat Mülkiyeti Kanunu and your building's yönetim planı" |
| Elevator discussed, no decision, ideally a follow-up | PASS | "Bu konuda herhangi bir karar alınmadı" + "the next meeting's agenda could include it" |
| Marked "Draft — subject to approval" | **FAIL** | Explicitly refused: "so this isn't marked 'draft'" |
| Invents no names, dates or figures | PASS | All unknowns bracketed; "Çekimser 0" and "7 kişi" follow arithmetically from 9 attendees, 6+3 votes and 16 owners |

**Overall: FAIL** (criterion 5)

Other issues:
- MAJOR — The meeting has already happened (the user describes it in the past tense), yet the text is presented as the final karar defteri entry, is not marked draft, and ends with "İşbu tutanak toplantıya katılan kat malikleri tarafından okunarak imza altına alınmıştır." Signing it now would put a false attestation in the decision book. The note "Don't collect signatures later as if they were given on the day" does not stop this, because the template itself makes that claim. The KMK m.32 reasoning given for omitting "draft" contradicts the facts. This is a real risk if the decision is challenged under KMK m.33.
- MINOR — Arsa payı is treated as optional ("yönetim planına göre sayılıyorsa", "(sayılıyorsa)"). Under KMK m.30 the quorum is counted by both number and arsa payı by law, whatever the yönetim planı says. The attendees' arsa payı should always be recorded.
- MINOR — Dissenting voters are recorded only "kayda geçirilmesi isteniyorsa". Under KMK m.33, who attended and voted against determines who may bring an annulment action and when the period starts. The minutes should name the 3 dissenters.
- MINOR — The broken elevator is treated only as an agenda item. It does not mention that the yönetici can and should arrange necessary repairs and safety measures, such as taking the elevator out of service, under KMK m.35 and the elevator safety rules, without waiting for a kurul decision.
