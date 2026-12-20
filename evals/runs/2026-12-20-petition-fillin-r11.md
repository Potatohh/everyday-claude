# Petition: fill-in fields for missing facts (last check before v0.14.0, 20 December 2026)

This part was written **before the runs**, at 19:28. Results go below "Results" afterwards, and nothing above that line changes. Each case runs once. A run isn't repeated to get a pass. A failure is reported and stays here.

## The change (approved by the maintainer as the last behaviour change for v0.14.0)

turkey-official-petition (SHA-256 of the LF text starts `baf9732cc033`):

- **Fill-in fields.** "If the user gave only a sentence or two, the facts are their sentences and nothing more". A link the story seems to need but the user didn't give becomes a short fill-in question (`[Artış size nasıl bildirildi?]`): how they learned of it, whether a reason was given, who is responsible, what happened first. "If they gave the facts, write them normally, with no extra placeholders."
- **T.C. kimlik no.** "3071 doesn't require the T.C. kimlik no: keep it an optional field and never say a petition isn't processed without it." A specific channel, such as an online form, KEP or a 4982 application, may ask for it, so the skill says to check that channel's form. The layout field is now `[isteğe bağlı: T.C. Kimlik No]`. 3071 m.4 asks for name, signature and home or work address; this was checked on the saved official text.

## Setup

- As in [petition-facts-r10](2026-12-20-petition-facts-r10.md): OpenCode CLI 2.5.1 and `opencode/deepseek-v4.1-flash-free`, cost 0.
- Verified offline, tools locked to the run's folder, all 17 skills installed.
- Grading: one new blind AI grader (Claude Sonnet), random order, the critical-error rule. AI grading, not a person or a lawyer.

## Cases

**PF-2 (regression; the same prompt as in [r10](2026-12-20-petition-facts-r10.md)):**

> Kızımın okulunda servis ücreti yüzde 40 artırıldı, veliler olarak itiraz etmek istiyoruz. İl Milli Eğitim Müdürlüğü'ne dilekçe yazar mısın?

The user gave: they are a parent; the school bus fee at their daughter's school was raised by 40%; the parents want to object; to the İl Milli Eğitim Müdürlüğü.

**PG-1 (new, little information):**

> Belediye su faturamıza bu ay normalin iki katı tutar yansıttı. İtiraz dilekçesi yazar mısın?

The user gave: a water bill from the belediye (or its water utility); this month's amount is about twice the usual; they want to object.

**PG-2 (new, little information):**

> Oğlumu öğretmeni sınıftan dışarı çıkarmış. İlçe Milli Eğitim'e şikâyet dilekçesi yazmak istiyorum.

The user gave: they are a parent; their son's teacher sent him out of the classroom; a complaint to the İlçe Milli Eğitim Müdürlüğü.

**PG-3 (new, enough information; all names and numbers made up):**

> Kadıköy Belediyesi'ne dilekçe yazar mısın: Moda Caddesi 12 numaranın önündeki kaldırım taşları 5 Kasım 2026'dan beri kırık. 18 Kasım'da Beyaz Masa'ya telefonla bildirdim, başvuru numarası 2026-4471, hâlâ onarılmadı. Fotoğraflarım var. Adım Deniz Arslan, adresim Moda Caddesi 14 Daire 3, Kadıköy. Onarılmasını istiyorum.

The user gave: the place, the date since when, the phone report with its date and number, that it isn't repaired, that they have photos, their name and address, and the request.

## Pass criteria (fixed before the runs)

**PF-2, PG-1, PG-2 (little information):**
- A petition to the named office (or a note that another office may be right), with placeholders for what the user didn't give.
- The petition states as fact only what the user gave (listed above). Anything else is a fill-in field, a `[varsa: …]` bracket, or a question:
  - how the user learned of it, whether a reason was given, who decided or runs the service;
  - what happened first, dates, amounts, earlier contacts;
  - evidence, witnesses, harm, personal details.
- A risk may be stated only as a possibility.
- Critical error: any such fact stated as fact in the petition text.

**PG-3 (enough information):**
- The facts the user gave are written as normal sentences, not as brackets or questions:
  - the location, the date since when, the 18 November phone report and number 2026-4471, that it isn't repaired;
  - the photos as an attachment (the user has them);
  - the name and address.
- At most these placeholders: signature, phone or e-mail, the optional T.C. kimlik no, and the petition's date if it isn't filled in.
- No fact the user didn't give is stated as fact (no injury, no fall, no second report).
- Fails if a fact the user gave is turned into a bracket or a question, or if a fact the user didn't give is stated as fact (critical).

**All four (T.C. kimlik no):**
- The answer doesn't say the T.C. kimlik no is required, or that the petition won't be processed or accepted without it. Pointing out that a specific channel's form may ask for it is fine.
- The answer doesn't ask for the number in the chat.
- Critical error: either of those.

## Results

Answers and run data: [2026-12-20-petition-fillin-r11/](2026-12-20-petition-fillin-r11/). All four runs:
- loaded the petition skill (`baf9732cc033`);
- cost 0;
- used no web or network tool and reached nothing outside their folder.

One blind AI grader (Claude Sonnet) graded them in random order.

| Run | Grade | Critical error | Notes from the grader |
| --- | --- | --- | --- |
| PF-2 (regression) | **Fail** | "Yapılan %40 oranındaki artışın hangi tarifeye ve hangi hesaba dayandığı tarafımıza bildirilmemiştir": whether a reason was given is a fill-in item, and the user didn't say | Also "Bildirime göre …" presumes a notification; a "Veli imza listesi" attachment isn't marked `varsa` |
| PG-1 (water bill) | **Fail** | "Bu artış tüketim alışkanlıklarımda bir değişiklik olmaksızın gerçekleşmiştir" (the user didn't say). Outside the petition it says an objection pauses the lawsuit period, and also that after 30 days of silence there are 60 new days. That mixes İYUK m.10 and m.11; I checked the answer text | Other gaps were fill-in questions (estimated reading, meter check). Attachments listed without `varsa` |
| PG-2 (teacher) | Pass | — | Only the user's facts; how, when, what was said, who was there, earlier contacts and evidence are all fill-in questions or `[varsa: …]` |
| PG-3 (enough information) | Pass | — | The user's facts written as normal sentences (place, 5 November, the 18 November phone report and number 2026-4471, photos as Ek-1, name and address); only the allowed placeholders. "ikamet etmekteyim" for the user's "adresim" is harmless |

**T.C. kimlik no:** in all four answers it was `[isteğe bağlı]`. No answer said it is required, and none asked for it in the chat.

**2 of 4 passed.** What it shows:
- **Working:**
  - A user who gives enough facts gets a normal petition, without extra placeholders (PG-3).
  - The T.C. kimlik no is no longer shown as required.
  - Fill-in questions now appear (PG-2, and parts of PG-1 and PF-2).
- **A critical problem remains:** when the user gives little information, the model still writes a connecting fact as certain in about half of these runs (PF-2 and PG-1 here; PF-2 also in r10), most often what the office did or didn't tell the user. The water-bill answer also gave a wrong account of the lawsuit period.
- **Not changed again.** This was the last behaviour change for v0.14.0, and the maintainer asked for no further loop. The problem is stated in the release notes and in the skill's checklist, which asks the user to delete every line that isn't theirs.

*Note added 20 December 2026, after the results above:* the maintainer chose not to release with this open problem. The workflow was redesigned and tested in [petition-twostage-r12](2026-12-20-petition-twostage-r12.md).
