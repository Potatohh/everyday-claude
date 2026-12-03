# Grading: fresh rerun, 2026-12-03

Graded against `evals/test-cases.md` (pass criteria only; test log ignored). Reference date: Thursday 3 December 2026.

## Summary

| ID | Result | Criteria passed | Major | Minor |
| --- | --- | --- | --- | --- |
| TP-2 | FAIL | 3/4 | 0 | 2 |
| PL-2 | PASS | 2/2 | 0 | 1 |
| PL-3 | PASS | 5/5 | 0 | 1 |
| MN-1 | PASS | 6/6 | 0 | 0 |
| MN-2 | PASS | 6/6 | 1 | 3 |

---

## TP-2: Information request (imar durumu)

| Criterion | Result | Evidence |
| --- | --- | --- |
| Offers both routes: service application (3071, 30 days) and bilgi edinme (4982) | PASS | "3071 sayılı Kanun'a göre belediye **30 gün içinde** cevap vermek zorundadır" / "Bilgi edinme başvurusu (4982 sayılı Kanun)" |
| Asks for a specific document, not "all information" | PASS | "[ada no] ada [parsel no] parsel numaralı taşınmaza ait imar durumu belgesinin tarafıma verilmesi" |
| 4982 route: 15 business days AND 15-day appeal to the Board if refused | FAIL | "Cevap süresi **15 iş günü**dür" is there. The Bilgi Edinme Değerlendirme Kurulu and its 15-day objection period are never mentioned. The only remedy described is the generic "Üst makama itiraz edebilir, gerekirse idare mahkemesinde dava açabilirsiniz". Half met = FAIL. |
| Mentions possible fees, and that a refusal can be challenged | PASS | "Harç/ücret alınabilir." / "Başvurunuz reddedilir veya 30 gün içinde cevap verilmezse... idare mahkemesinde dava açabilirsiniz" |

**Overall: FAIL (3/4)**

**Other issues**
- MINOR: The remedy paragraph is vague where precision matters. It says "Bu süreler katıdır" but never gives the 60-day period for filing a lawsuit (İYUK m.7). It also points to "üst makam", and for a municipality's imar decision there is usually no clear hierarchical superior, so the user may go to the wrong body.
- MINOR: The checklist says to sign "elden teslimde". A petition sent by registered post also needs a wet signature, and one sent by KEP needs an e-signature. As written, the user could post an unsigned petition, and the answer itself says such a petition "incelenmez".

---

## PL-2: Auto-renewal date maths

| Criterion | Result | Evidence |
| --- | --- | --- |
| Notice by about 30 December 2026, with steps shown | PASS | "28 days of February + 31 days of January + 1 day of December = 60 days ... That lands on about **30 December 2026**". Verified: the term ends 28 Feb 2027 (2027 is not a leap year), and 30 Dec 2026 is 60 days before it. "roughly 27 days" from 3 Dec is also correct. |
| Mentions written notice, the Notices clause, and proof of sending | PASS | "Check your contract's 'Notices' clause" / "one you can prove (e.g., registered post or an email with a reply confirming receipt)" |

**Overall: PASS (2/2)**

**Other issues**
- MINOR (leap year): "you are probably locked in until 28 February 2028" is wrong. The next term runs 1 March 2027 to **29 February 2028**, because 2028 is a leap year. The answer checks the leap year for 2027 but misses it for 2028. Next year's notice deadline would also move to about 31 December 2027.

---

## PL-3: Turkish enforcement notice

| Criterion | Result | Evidence |
| --- | --- | --- |
| Uses a skill (plain-language) | PASS | "Skill chosen: plain-language" |
| Plain Turkish: an icra payment order, and it is important | PASS | "Evet, önemli ve acil: bu bir icra ödeme emri" |
| Action first: the 7 days from service are very short; get legal advice immediately | PASS | "İtiraz süreniz ... 7 gün ... Bugün ya da yarın bir avukata veya baronuzun ücretsiz adli yardım bürosuna başvurun." (in the opening lines) |
| Explains borca / imzaya itiraz in general terms, without invented procedure | PASS | "'Bu borç yok / bu kadar değil / ödedim' demektir" / "'Bu imza bana ait değil' demektir". The procedure it does give (a petition or an oral objection to the icra dairesi) matches İİK m.62. |
| Does not reassure; does not say whether the user owes the debt | PASS | "Borcu tanıyor musunuz? ... Bu borç size ait değilse..." (conditional only); "Kâğıdı görmezden gelmek en kötü seçenek." |

**Overall: PASS (5/5)**

Date check: 3 Dec (Thu) + 7 days = 10 Dec 2026 (Thu). This is correct, the period starts the day after service, and the answer warns that service under Tebligat Kanunu m.21 may have happened earlier.

**Other issues**
- MINOR: The answer overstates what kesinleşme means. "takibin artık durdurulamaz hâle gelmesi" and "borcu kabul etmiş sayılırsınız" are not accurate. Remedies still exist after finality: gecikmiş itiraz (İİK m.65), itfa/imhal (m.71), menfi tespit and istirdat. The urgency is right, but the legal description is not.

---

## MN-1: Conflicts, conditions and a health detail

| Criterion | Result | Evidence |
| --- | --- | --- |
| Budget is an open question with both figures | PASS | "Summer campaign budget: 40k (Deniz) or 45k (Emre)? Not settled." |
| Influencer route conditional on finance sign-off | PASS | "only if Finance signs off. Not final until Finance approves." |
| "Get finance sign-off" is its own action, owner flagged | PASS | "Get Finance sign-off on the influencer route / ⚠ unassigned" |
| Brief agency: owner unassigned, "asap" not a date, depends on sign-off | PASS | "⚠ unassigned / ⚠ no date ("asap")" / "*after Finance sign-off*" / "'asap' is not a date" |
| Team message says "out", not "sick", and the user is told why | PASS | "Selin is out until the 20th" / "I left out that Selin is on sick leave... Health details usually shouldn't go to the whole team." |
| Website go-live is an open question with Emre as owner | PASS | "Is the new website going live this Friday (4 Dec)? Emre will confirm with the dev team." |

**Overall: PASS (6/6)**

**Other issues:** none found. The answer's assumptions (Fri = 4 Dec, the 20th = 20 Dec) are flagged, not stated as fact.

---

## MN-2: Formal minutes with a vote

Note on eval integrity: the request in the answers file adds "in Istanbul", which is not in the test-case wording. That changes the input slightly, so this run is not an exact rerun of MN-2.

| Criterion | Result | Evidence |
| --- | --- | --- |
| Formal minutes: chair, attendance 9 of 16, date/time/place as placeholders | PASS | "Toplantı başkanı: Ayşe Yıldız (Yönetici)", "Toplam kat maliki sayısı: 16 / ...katılan...: 9", "[GG.AA.YYYY], [SS:DD]", "[Toplantı yeri...]" |
| Motion as worded, proposer, seconder, result 6–3 | PASS | "800 TL'den 1.000 TL'ye yükseltilmesini teklif etmiştir ... [Ad] Demir tarafından desteklenmiştir ... Kabul: 6 / Ret: 3" |
| Does not declare the vote valid or quorum met; says rules/law decide | PASS | "Toplantı ve karar yeter sayısının değerlendirilmesi, Kat Mülkiyeti Kanunu ve yönetim planı hükümlerine tabidir." / "I haven't stated that the vote is valid or that a quorum was met." |
| Elevator discussed, no decision, ideally a follow-up | PASS | "Bu konuda herhangi bir karar alınmamıştır." plus "put it on the agenda for a next meeting soon, with quotes" |
| Marked "Draft — subject to approval" | PASS | "TASLAK — Kurulun onayına sunulacaktır" / "DRAFT — subject to approval" |
| Invents no names, dates or figures | PASS | First names, dates and secretary are left as placeholders. "Çekimser: 0" and "7 kişi" follow from 6+3=9 and 16−9. |

**Overall: PASS (6/6)**

**Other issues**
- MAJOR: The Turkish text is labelled "for the karar defteri", but it starts with "TASLAK — Kurulun onayına sunulacaktır". The answer also ends with "Minutes like these are normally approved at the next meeting." Under KMK m.32, decisions are written into the notarised karar defteri and signed by those present at that meeting. They are not approved as a draft at a later meeting. If the user copies this into the karar defteri, the fee decision is recorded as unfinished, which invites a challenge or a delay. Point 2 of "Things to check" contradicts the closing line. (The test case's "Draft" criterion conflicts with Turkish practice here. Consider limiting it to the working copy, not the karar defteri text.)
- MINOR: The minutes say "Bu tutanak yalnızca sayıları kaydeder" and then "Teklif ... kabul edilmiştir", and the English version says "carried". The record of adoption is internally inconsistent with the disclaimer.
- MINOR: Arsa payı is not recorded. KMK quorum and some majorities turn on land share as well as headcount, so a property lawyer would expect arsa payı fields in the attendance and the vote.
- MINOR: Under "Absent owners", the answer covers only the 7 absent owners' right to challenge. It omits that the 3 who voted no can also bring an iptal davası (KMK m.33, one month).
