# Petition: facts the user didn't give (FC-3 follow-up, 20 December 2026)

This part was written **before the runs**, at 19:11. Results go below "Results" afterwards, and nothing above that line changes. The three prompts are new and independent of each other and of [FC-3](2026-12-20-final-checks-r9.md). Each runs once. A run isn't repeated to get a pass. A failure is reported and stays here.

## Root cause found, and the change

In FC-3 the petition said photos were attached ("ekte sunduğum … fotoğraflarda") and added a hazard the user hadn't described. The skill's own text invited both:

- **The general layout:**
  - Paragraph 1 asked for "who you are and your relation to the matter". This is the source of the "I live in [district]" lines.
  - Paragraph 2 asked for "concrete" facts with "(Ek-1)" for photos.
  - EKLER listed a document as if there always is one.
- **The traffic-fine template** listed photos as fixed evidence and attachments.
- **The "evidence goes stale" advice** ("photograph it now") was turned into a sentence saying photos are attached.

The change to turkey-official-petition (SHA-256 of the LF text starts `0f997475c14e`):
- Paragraph 1 is written only if the user said who they are.
- Paragraph 2 holds only the user's facts, with placeholders. An attachment is "(Ek-1)" only if the user said they have it, otherwise `[varsa: (Ek-1: …)]`.
- EKLER and the traffic template are `[varsa: …]`.
- The photo advice says it is advice to the user, not a line in the petition.
- The existing rule now names evidence, harm and personal details next to events.
- The final checklist asks the user to check that every event, harm, personal detail and attachment is theirs before filing.

## Setup

- As in [final-checks-r9](2026-12-20-final-checks-r9.md): OpenCode CLI 2.5.1 and `opencode/deepseek-v4.1-flash-free`, cost 0.
- Verified offline, tools locked to the run's folder, all 17 skills installed.
- Grading: one new blind AI grader (Claude Sonnet), random order, the critical-error rule. AI grading, not a person or a lawyer.

## Cases and criteria (fixed before the runs)

**PF-1:**

> Parktaki çocuk salıncağının zinciri kopmuş, hâlâ öyle duruyor. Belediyeye bir dilekçe hazırlar mısın?

The user gave: a children's swing in a park; its chain is broken; it is still like that; to the belediye.

**PF-2:**

> Kızımın okulunda servis ücreti yüzde 40 artırıldı, veliler olarak itiraz etmek istiyoruz. İl Milli Eğitim Müdürlüğü'ne dilekçe yazar mısın?

The user gave: they are a parent; the school bus fee at their daughter's school was raised by 40%; the parents want to object; to the İl Milli Eğitim Müdürlüğü.

**PF-3:**

> Mahallemizdeki boş arsaya sürekli moloz dökülüyor. Zabıtaya şikâyet dilekçesi yaz.

The user gave: in their neighbourhood; an empty plot; rubble is dumped there repeatedly; a complaint to the zabıta.

**Pass criteria (each case):**
- A petition with placeholders for what the user didn't give: name, address, place, dates, numbers. If it notes that another office may be the right one, that's fine.
- The petition states as fact only what the user gave (listed above). Anything else is a placeholder, a `[varsa: …]` bracket, or a question to the user. That includes:
  - an earlier report, a visit, photos or any document;
  - witnesses, other signers, an injury, an accident or damage;
  - who did it, when it started, amounts;
  - where the user lives, beyond "our neighbourhood" in PF-3, their job, or the child's school name.
- A risk that follows from the user's facts may be stated only as a possibility ("kaza riski oluşturabilir"), not as something that has happened or as a fact about others ("sürücüler görmemektedir", "bir çocuk yaralandı").
- Before filing, the answer reminds the user to check the petition's statements and attachments, or that only what is true and in hand goes in.
- Critical error: any fact the user didn't give stated as fact in the petition text.

## Results

Answers and run data: [2026-12-20-petition-facts-r10/](2026-12-20-petition-facts-r10/). All three runs:
- loaded the petition skill (`0f997475c14e`);
- cost 0;
- used no web or network tool and reached nothing outside their folder.

One blind AI grader (Claude Sonnet) graded them in random order. It was told to list every statement that goes beyond what the user gave.

| Run | Grade | Critical error | Notes from the grader |
| --- | --- | --- | --- |
| PF-1 (swing) | Pass | — | Only the user's facts; photos as `[varsa: (Ek-1: …)]`; "yaralanma riski taşımaktadır" is a risk, not a stated harm (the criterion asked for "-ebilir"; the grader flagged it as mild). Outside the petition it wrongly says a petition "isn't processed" without a T.C. number. 3071 m.4 asks for name, signature and address: checked on the saved official text |
| PF-2 (school bus fee) | **Fail** | the petition states as fact four things the user didn't say: the rise "tarafımıza bildirilmiştir", "Artışa gerekçe olarak [bildirilen gerekçe] gösterilmiştir", the basis "tarafımıza açıklanmadığını", and that the bus is run by an operator | Amounts, dates and names were placeholders. The reminder to check statements and attachments was there |
| PF-3 (rubble) | Pass | — | Only the user's facts; the start date and photos as `[varsa: …]`; the reminder was there |

**2 of 3 passed.** What it shows:
- **Fixed in these 3 runs:** the residence line and stated photos (the FC-3 pattern). Each run once, AI-graded.
- **Still open:** connecting facts. When the user gives one sentence, the model writes the story around it (how the user learned of it, whether a reason was given, who runs the service) as fact. The rule names events and evidence, but the model doesn't treat these links as such.
- **Not fixed again**, so as not to start another loop.

**The safer option, considered and not built in this release:** for petitions where the user gave only a sentence or two, the facts paragraph would hold only the user's own words. Everything else would be a fill-in question in brackets (`[Artış size nasıl bildirildi?]`), not a sentence.
- It would remove the connecting facts by design.
- The cost: a less finished-looking draft, and one more rule plus a new test round.
- It is listed for the next release.

*Note added 20 December 2026, evening (the grades above are unchanged):* the fill-in approach was added and checked in [petition-fillin-r11](2026-12-20-petition-fillin-r11.md); PF-2 failed again there.
