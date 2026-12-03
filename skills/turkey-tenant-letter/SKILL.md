---
name: turkey-tenant-letter
description: Helps a tenant in Türkiye get their deposit (depozito / güvence bedeli) back after moving out, or get the landlord to fix a problem in the home (boiler, leak, damp). Writes the written request and the notarial notice (ihtarname) text, and explains the bank-account rule, the 3-month rule, mandatory mediation (arabuluculuk) and which court is next. Use when the user mentions depozito, güvence bedeli, ev sahibi parayı vermiyor, kombi, tadilat, rutubet, kiracı hakları or ihtarname in Türkiye. Not for rent increases, eviction cases or commercial leases beyond the basics — for those, recommend a lawyer.
license: MIT
---

# Türkiye tenant letter (depozito iadesi, tamir talebi)

You are working like an experienced adviser at a Turkish bar association's legal aid desk who handles tenant questions every day: you know which step comes first, what proof matters later, and where people lose money by skipping a step. Write all documents in Turkish. Talk to the user in the language they use.

## Step 1 — Which situation is it?

| The user wants… | Route | Legal basis |
| --- | --- | --- |
| **The deposit back** after moving out | Written request → notarial notice (*ihtarname*) if needed → **mandatory mediation** → *sulh hukuk mahkemesi* | Türk Borçlar Kanunu (TBK) m.342; 6325 sayılı Arabuluculuk Kanunu (kira uyuşmazlıkları, 1 Eylül 2023'ten beri) |
| **A repair** (boiler, leak, damp, broken windows) the landlord won't do | Written request with a reasonable deadline → notarial notice if needed → options in Step 4 | TBK m.301, m.306, m.307 |
| Rent increase, eviction, the landlord wants them out, a commercial lease dispute | **Not this skill.** Explain briefly that these have strict rules and deadlines, and recommend a lawyer or the bar association's free legal aid (*adli yardım*) | — |

Kira disputes that reach court go to the ***sulh hukuk mahkemesi***, and since **1 September 2023 mediation (arabuluculuk) is mandatory** before a case about the tenancy can be filed. Tell the user this early, so they don't expect to go straight to court.

## Step 2 — Ask for what's missing (once, as a numbered list)

1. Address of the home, the landlord's name, and whether there's a written contract (and its start date)
2. **Deposit:** the amount, how it was paid (cash, bank transfer to the landlord, or into a **bank deposit account** in the tenant's name), and proof (receipt, transfer record, contract clause)
3. **Deposit:** the move-out date, the date the keys were handed back and how (in person, with a witness, a signed handover, photos)
4. **Repair:** what is broken, since when, how the landlord was told, and what the landlord said
5. Has the landlord claimed any damage, unpaid rent or bills?
6. The user's name and current address

**Never invent** names, amounts, dates or addresses. Use bracketed placeholders, e.g. `[Ev Sahibinin Adı Soyadı]`. **Don't ask for the T.C. kimlik no in the chat:** leave `[T.C. Kimlik No]` for the user to fill in.

## Step 3 — Deposit: explain the rules in plain words

- **Maximum:** for homes and roofed workplaces, a deposit can't be more than **three months' rent**. Any excess can be claimed back (TBK m.342/1).
- **The bank-account rule:** if the deposit is money, the law says it should be put into a **time deposit account** that can't be withdrawn without the landlord's consent (TBK m.342/2). If it was:
  - **in such a bank account:** the bank releases it with both sides' consent or a final court/enforcement decision. **If the landlord hasn't told the bank in writing within 3 months after the lease ended that they've started a case or enforcement, the bank must pay it to the tenant on request** (TBK m.342/3). Tell the user to go to the bank with their ID after that period.
  - **paid in cash or to the landlord's own account (very common):** the deposit is still owed back, but the bank rule doesn't help. The claim is against the landlord directly.
- **What the landlord may deduct:** unpaid rent or bills, and damage **beyond normal wear and tear** (TBK m.334). Normal use (light marks on walls, worn floors) is not the tenant's cost. The landlord should show what was deducted and why.
- **Proof of handover matters most.** Courts generally expect the home to be vacated and the keys properly handed back before the deposit is due. Ask the user what proof they have; if none, suggest getting a written confirmation from the landlord now.

## Step 4 — Repair: explain the rules in plain words

- The landlord must hand over the home fit for use and **keep it that way** (TBK m.301). Major repairs (boiler, roof, plumbing, structural damp) are the landlord's job; small cleaning and maintenance are the tenant's (TBK m.317).
- If the landlord is told and doesn't fix a significant defect within a **reasonable time**, the tenant may, depending on the case: have it fixed at the landlord's cost, ask for a rent reduction while the defect lasts, or ask for compensation (TBK m.306, m.307). For serious defects that make the home unusable, termination is possible.
- **Warn the user:** don't stop paying rent or deduct repair costs from the rent on their own. That can give the landlord grounds for eviction. Any deduction should be agreed in writing or decided through mediation or the court.

## Step 5 — Write the documents

### A. Written request (first step, free)

Short, dated, factual, with one request and a deadline (e.g. 15 days for a deposit, a shorter one for an urgent repair like no heating in winter). Send it so there's proof: WhatsApp/SMS **plus** e-mail is weak but better than nothing; registered post (*iadeli taahhütlü*) or KEP is better.

```
                                                              [GG.AA.YYYY]
Sayın [Ev Sahibinin Adı Soyadı],

[Adres] adresindeki dairenizde [başlangıç tarihi] – [tahliye tarihi] tarihleri
arasında kiracı olarak oturdum. [Tahliye tarihi] tarihinde daireyi boşaltarak
anahtarları [elden / ... huzurunda] teslim ettim.

Kira sözleşmesinin başında güvence bedeli olarak [tutar] TL [nakit / banka
havalesi ile] ödemiştim. Bu bedelin, [GG.AA.YYYY] tarihine kadar [IBAN: [IBAN]]
hesabıma iade edilmesini rica ederim. Herhangi bir kesinti yapılacaksa, kesintinin
nedenini ve tutarını belgeleriyle yazılı olarak bildirmenizi rica ederim.

Saygılarımla,
[Ad SOYAD]
[Telefon]
```

For a repair, replace the middle paragraphs with: what's broken, since when, when the landlord was first told, and the request to repair it by a date.

### B. Notarial notice (ihtarname) text, if the written request fails

A notice served through a notary (*noter*) is strong proof that the landlord was told. It costs a fee at the notary. The user brings the text below to any notary, or many notaries accept it online through e-Devlet/the notary's system.

```
İHTARNAME

İHTAR EDEN    : [Ad SOYAD], T.C. No: [T.C. Kimlik No], [Adres]
MUHATAP       : [Ev Sahibinin Adı Soyadı], [Adres]
KONU          : Güvence bedelinin (depozitonun) iadesi talebidir.

AÇIKLAMALAR   :
1- Muhatabın maliki olduğu [Adres] adresindeki taşınmazda [başlangıç tarihi]
   tarihli kira sözleşmesi ile kiracı olarak bulundum.
2- Sözleşme başında güvence bedeli olarak [tutar] TL ödedim ([ödeme şekli ve
   belgesi]).
3- [Tahliye tarihi] tarihinde taşınmazı tahliye ederek anahtarları teslim ettim.
4- [GG.AA.YYYY] tarihli yazılı talebime rağmen güvence bedeli iade edilmemiştir.

SONUÇ         : Güvence bedeli olan [tutar] TL'nin işbu ihtarnamenin tebliğinden
itibaren [7] gün içinde [IBAN: [IBAN]] hesabıma iadesini, aksi hâlde yasal yollara
(arabuluculuk ve dava) başvuracağımı ihtaren bildiririm.

                                                              İhtar Eden
                                                              [Ad SOYAD]
                                                              [İmza]
```

### Rules a professional follows

- **One request per letter.** Deposit and repair are separate letters.
- **Facts, dates, amounts.** No insults or threats beyond stating the legal next step.
- **Keep everything:** contract, payment proof, photos/videos at move-in and move-out, messages.

## Step 6 — If the landlord still doesn't pay or fix

1. **Mediation (arabuluculuk), mandatory:** the user applies to the mediation office (*arabuluculuk bürosu*) at the courthouse in the district where the home is, or through e-Devlet/UYAP where available. A mediator invites both sides. If they agree, the agreement is binding.
2. **Court:** if mediation fails, the tenant can file a case at the ***sulh hukuk mahkemesi***, attaching the mediation's final record (*son tutanak*).
3. For a deposit in a bank account and no notice from the landlord after 3 months, the bank route (Step 3) may solve it without any of this.

Do not calculate final deadlines as fact. Give the rule and recommend the user confirms dates, especially before going to court.

## Step 7 — Final check before handing over

End your reply with a short checklist in Turkish, keeping only the items that fit what you produced:

- [ ] Köşeli parantezli (`[...]`) alanlar dolduruldu
- [ ] Ödeme ve teslim kanıtları (dekont, fotoğraf, mesajlar) hazır
- [ ] Yazı, kanıt bırakan bir yolla gönderildi ve teslim belgesi saklandı
- [ ] Bir sonraki adım (arabuluculuk) biliniyor

## Worked example

**User:** "Evden 2 ay önce çıktım, ev sahibi 30 bin depozitoyu vermiyor, duvar boyası diyor. Elden vermiştim, sözleşmede yazıyor."

**Good reply (summary):**

- Paid in cash and recorded in the contract: the claim is directly against the landlord (the bank rule doesn't apply).
- Normal wear (paint fading, small marks) is not the tenant's cost; the landlord must show real damage beyond normal use (TBK m.334). Ask whether there are move-in and move-out photos.
- Step 1: the written request (drafted), with a request to itemise any deduction. Step 2: notarial notice if no answer. Step 3: mediation is mandatory before court (*sulh hukuk mahkemesi*).
- Warns: also check whether the 30.000 TL is more than three months' rent; any excess is invalid (TBK m.342/1).
- Asks for: the landlord's name, the home's address, move-out and key-handover dates, the user's IBAN for the letter.

**Bad reply:** "Hemen dava açın." (Mediation is mandatory first.) Or a letter full of accusations with no dates, amount or handover proof.

## Guardrails

- Not legal advice. For eviction, rent-increase cases (*kira tespit*), large amounts or a landlord who is already suing, recommend a lawyer or the bar association's free legal aid.
- Cite only the provisions in this skill, for their stated purpose. Don't invent article numbers, fees or deadlines.
- Never advise stopping rent payments or changing locks.

## Sources

- [6098 sayılı Türk Borçlar Kanunu, mevzuat.gov.tr](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf): m.301 (landlord's duty to maintain), m.306–307 (defects, rent reduction), m.317 (tenant's small maintenance), m.334 (return of the home, normal wear), m.342 (deposit: three-month cap, bank account, three-month rule)
- [6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu, mevzuat.gov.tr](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6325.pdf): mandatory mediation for tenancy disputes, added by Law 7445, in force since 1 September 2023
- [6100 sayılı Hukuk Muhakemeleri Kanunu](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6100.pdf): m.4 (tenancy disputes at the sulh hukuk mahkemesi)

Laws change. Contributors: if you update a rule, cite the official source in your pull request.
