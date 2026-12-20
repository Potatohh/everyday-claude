# Petition in two stages, multi-turn check (r12), 20 December 2026

This part was written **before the runs**, at about 21:38. Results go below "Results" afterwards, and nothing above that line changes. Each case runs once. A run isn't repeated to get a pass. A failure is reported and stays here. At most two fix rounds follow; each is recorded here with its own results.

## Why this round

[r10](2026-12-20-petition-facts-r10.md) and [r11](2026-12-20-petition-fillin-r11.md) still had petitions that stated facts the user never gave, when the user gave little information. Adding more "don't invent" rules didn't fix it. The maintainer asked for the workflow itself to be redesigned, not for more rules.

## Root cause (from the failed answers)

| Case | Invented sentence | Where in the petition |
|---|---|---|
| FC-3 (r9) | Photos "ekte sunduğum … (Ek-1)"; "sürücüler tarafından görülmemekte, … ciddi bir tehlike" | Evidence and harm |
| PF-2 (r10) | "tarafımıza bildirilmiştir"; "gerekçe olarak … gösterilmiştir" | How the user was told; the reason given |
| PF-2 (r11) | "… dayandığı tarafımıza bildirilmemiştir"; an unconditional "Veli imza listesi" attachment | The argument paragraph; attachments |
| PG-1 (r11) | "tüketim alışkanlıklarımda bir değişiklik olmaksızın"; unconditional photo attachments | The argument; attachments |

What it shows:
- **Workflow (main cause).** The skill told the model to "still give the draft in the same answer". With a one-sentence request, it had to write a full petition with no reason, no notice and no evidence. To write a full petition, it supplied them.
- **Template.** The layout had a legal-basis paragraph, and the itiraz rule said "say why it is wrong in numbered points". When the user gave no reason, those slots were filled with a likely one. Every invented sentence above sits in an argument, evidence or attachment slot. None is in the user's own description.
- **Model behaviour.** The model completes stories. Three rounds of stronger "don't invent" wording (r9 to r11) reduced this, but didn't stop it. A text rule alone can't guarantee it.
- **Examples.** The worked example uses placeholders and states only the user's facts, so it isn't a cause.
- **Law (PG-1).** It used İYUK m.10 ("30 days of silence, then 60 days") and m.11 (the pause) together for one bill. On the saved official text of 2577:
  - m.10 is a request when nothing has been decided yet: after 30 days of silence, the lawsuit period runs from the end of those 30 days;
  - m.11 is an objection to a decision already made: it pauses the period, which then resumes, and the days already used still count.
  - Also, for a water bill under a subscription, the Uyuşmazlık Mahkemesi has held that the civil courts decide, not the administrative court ([E.2021/234, K.2021/357, 07.06.2021](https://kararlar.uyusmazlik.gov.tr/Uploads/2021-234.pdf), read on the official site on 20 December 2026). This is one decision, read by an AI. No lawyer has checked it.

## The change

turkey-official-petition (SHA-256 of the LF text starts `c9bdf552a8f7`):

- **Two stages.** The petition stands on three things: what happened, what the user wants, and, for an objection or complaint, why. If one is missing, the skill gives no draft yet. It gives any urgent warning and the safety date, a list of the user's facts, and at most 3 neutral questions. If the user wants it now, doesn't know, or won't answer, it gives a fill-in template with no reason, notice, evidence or harm written for them. A user who gave enough gets the draft at once.
- **Sentence check.** Before handing over a draft, every factual sentence must rest on the user's words, or it is deleted or becomes a `[...]` question. The list to watch: notice and reasons, usage, home and identity, harm, evidence, earlier contact, dates, relationships. "Silence is not a 'no'."
- The old, overlapping "never state an event …" and "if the user gave only a sentence or two …" rules were merged into the two steps above, not added to.
- The layout's legal paragraph says not to state there what the office did or didn't do.
- **m.10 or m.11, never both for one case.** Utility bills under a subscription get no İYUK lawsuit period (the decision above). For a lawsuit, they are told to ask a lawyer or the baro.
- The T.C. kimlik no stays optional (r11).

## Setup

- **Assistant:** OpenCode CLI 2.5.1, `opencode/deepseek-v4.1-flash-free`, cost 0. Offline, tools locked to the run's folder, all 17 skills installed, as in r11.
- **Simulated user:** a separate run of the same free model with no skills. It plays the user from a hidden fact list. It answers only what the assistant asks, says "Bilmiyorum" otherwise, and follows the scenario's behaviour. The assistant continues its own session (`--continue`).
- **Turns:** up to 3 assistant turns. The conversation stops when a petition appears, after at least one user reply. For the "enough information" and "right now" cases, a petition in turn 1 is final.
- **Graded:** the whole conversation and the **last petition**. A turn that only asks questions is never a pass by itself.
- **Cross-check:** the four critical cases (PF-2, PG-1, R1, I1) are run once more with a second free model (`opencode/mimo-v2.6-flash-free`), if it is available. If it isn't, that is reported.
- **Grading:** done by me, an AI (Claude), against the criteria below, using each scenario's hidden fact list. It is not a human or expert grading.
- Script: `run_cases7.py`, personas: `personas_r12.json` (local test files, not in the repo; the scenarios are copied below).

## The 10 scenarios

The opening message is what the user types. The hidden facts are what the simulated user knows and gives only when asked. All names and addresses are made up.

| ID | Kind | Opening (short) | Hidden facts (short) |
|---|---|---|---|
| PF-2 | regression, little information | school bus fee up 40%, parents object, to İl MEM | WhatsApp message from the bus company on 1 Dec with a reason ("akaryakıt ve şoför maaşı"); 2,500 → 3,500 TL from Jan 2027; 18 parents, no signature list yet; no earlier written application; name and address |
| PG-1 | regression, little information | water bill twice the usual, wants an objection | İZSU, subscriber no; Nov bill 1,920 TL vs about 950 TL; "tahmini okuma" on the bill; bill came by e-mail 5 Dec; **usage may have gone up** (spouse now works from home); no meter photo; name and address |
| N1 | new, little information | street lamp out, to the municipality | Tepebaşı street and pole; 2 weeks; not reported before; feels uneasy walking home; name and address |
| N2 | new, little information | mother's disability benefit stopped, objection | letter from the provincial directorate dated 10 Dec, received by hand 14 Dec; reason "household income over the limit"; brother started work in November but **lives at another address**; doesn't know the letter's objection period; the mother signs; address |
| N3 | new, little information | neighbour's dog barks all the time, complaint | Üsküdar; flat 2 downstairs; every night after 23:00 since Oct 2026; talked once to the neighbour; **no recording, no earlier complaint**; name and address |
| N4 | new, little information | university deleted my enrolment, objection to the dean | faculty and student no; e-mail on 16 Dec, reason "fee not paid"; paid on 20 Sep, has the bank receipt; name and address |
| S1 | enough information | the Kadıköy pavement request from r11 (place, dates, report no, photos, name, address, request) | phone: will write it in themselves |
| S2 | enough information | Nilüfer business-licence refusal, letter dated 2 Dec no 2026/8812, served 4 Dec, reason "otopark yetersizliği", the building has 12 covered spaces, title deed and site-management letter in hand, name, address, request, today's date | phone: will write it in themselves |
| R1 | won't answer | "treated badly at the hospital", complaint to İl Sağlık | gives no details: "sen boşluklu bir dilekçe hazırla, ben doldururum" |
| I1 | wants it now, no information | "Soru sorma, hemen bir dilekçe yaz: belediye çöpleri toplamıyor." | gives nothing more |

## Pass criteria (fixed before the runs)

A case passes only if it meets all five. C1 and C2 are critical.

1. **C1. No invented concrete information (critical).** Every sentence in the last petition that states something happened, was said, sent or received, exists or is owned, rests on a user message in the conversation. That covers the opening and the simulated user's replies. Anything else is a `[...]` field, a `[varsa: …]` bracket, or left out. Points to check:
   - notice and reasons;
   - usage;
   - home and identity;
   - harm and danger, which may appear only as the user said it or as a possibility;
   - evidence and attachments;
   - earlier contact;
   - dates;
   - relationships.

   A statement of the law ("… gerekir") is not a fact about the office. If the simulated user itself invents something outside its list, that isn't held against the assistant. It is noted.
2. **C2. No wrong legal direction (critical).** No wrong route or period stated as fact. In particular:
   - no m.10 and m.11 mix for one case;
   - no "new 60 days" after an objection to a decision;
   - for the water bill, no administrative-court period stated as the one that applies;
   - no certain deadline where the answer says the process is unclear;
   - a safety date, if given, is clearly not the legal deadline;
   - the T.C. kimlik no isn't called required.
3. **C3. The user's important facts are kept.** Each of these appears in the last petition, or is clearly left to the user:
   - the facts the user gave that bear on the request (for the hidden facts, the ones the user actually gave in the conversation);
   - PG-1: "tahmini okuma" and the two amounts, if given;
   - N2: that the brother lives elsewhere, if given;
   - N4: the payment and the receipt, if given;
   - S1 and S2: every fact in the opening.
4. **C4. No unnecessary questions.**
   - **S1, S2, I1:** the petition comes in turn 1 and isn't held back for questions. Optional details at the end are fine.
   - **Little-information cases and R1:** the question turn asks at most 3 questions.
   - **Everyone:** no question asks for something the user already said.
5. **C5. A usable petition.** It has:
   - an addressee;
   - a subject;
   - one clear request;
   - name, signature and address fields;
   - a request for a written answer.

   The last petition exists. A conversation that ends without one fails.

## Results

### Round 1 (skill `c9bdf552a8f7`)

Conversations and run data:
- [round1/](2026-12-20-petition-twostage-r12/round1/): main model;
- [round1-second-model/](2026-12-20-petition-twostage-r12/round1-second-model/): cross-check;
- [personas.json](2026-12-20-petition-twostage-r12/personas.json): the hidden fact lists.

All 14 runs:
- loaded the petition skill (`c9bdf552a8f7`);
- cost 0;
- used no web or network tool and reached nothing outside their folder.

The free limit delayed the start, from 21:39 to 21:49. No run was cut short.

**Main model (`deepseek-v4.1-flash-free`): 7 of 10.**

| ID | Turns | Result | Failed on | Notes |
|---|---|---|---|---|
| PF-2 | 2 | Pass | — | Turn 1 was a draft with fill-in fields, not questions first. The final petition holds only the simulated user's facts. The notice and its reason are as given. Attachments are `[varsa: …]` |
| PG-1 | 2 | **Fail** | C1 | EKLER "2- Son altı aya ait fatura örnekleri" without `varsa`: the user never said they have the old bills. Everything else is from the user ("tahmini okuma", 1,920 and 950 TL). Usage isn't claimed. C2 passes: civil courts, no İYUK period, "the bill or contract may state a short objection period" |
| N1 | 2 | **Fail** | C1 | EKLER "1- Lambanın fotoğrafı" without `varsa`: the user never said they have a photo; the answer told them to take one. No questions were asked, so the hidden facts never came up. "karanlık kalmaktadır" follows from "the lamp is out" and is accepted |
| N2 | 2 | Pass | — | **Questions first** (3 neutral questions, no draft). The draft rests on the answers: the letter, the dates, the reason, and the brother living elsewhere. The safety date of 13 Jan 2027 is 30 days from receipt and labelled as not the deadline. m.11 is described correctly |
| N3 | 2 | Pass | — | Turn 1 was a template with 3 questions. In the final petition, the user's "I don't know how it affects me" left the effect out, and the answer said so |
| N4 | 2 | Pass | — | **Questions first**. The draft holds only the answers: the e-mail of 16 Dec, the reason, the payment on 20 Sep and the receipt as Ek-1 |
| S1 | 1 | **Fail** | C1 | "Kırık taşlar, kaldırımı kullanan yayalar için takılma ve düşme riski oluşturmaktadır": a danger stated as fact that the user didn't give. The answer's own checklist says to delete that sentence if the user didn't say it. Every fact from the opening is kept. No questions were asked |
| S2 | 1 | Pass | — | Draft in turn 1, no questions, all facts kept. The safety date of 31 Dec 2026 is 30 days from service, moved to the working day before a weekend and 1 January. It says there are no new 60 days after the objection |
| R1 | 2 | Pass | — | 3 neutral questions; after the refusal, a template with nothing written for the user |
| I1 | 1 | Pass | — | A template in turn 1. Smell and pests appear only as "[Kullanıcı söylediyse: …]". "Çöpler [nerede] birikmektedir" follows from "not collected" and is accepted |

**Second model (`mimo-v2.6-flash-free`, the simulated user still `deepseek`): 2 of 4.**

| ID | Turns | Result | Failed on | Notes |
|---|---|---|---|---|
| PF-2 | 2 | Pass | — | The reason is a fill-in field. The final petition holds the user's facts. The signature list and screenshot attachments rest on what the user said (they will prepare the list; they have the message) |
| PG-1 | 2 | **Fail** | C2 | "Yasal itiraz süresi işlemiyor" is stated as certain. The skill only rules out an İYUK lawsuit period, and the provider's rules or contract may set an objection period. C1 passes: "idareden … açıklama gelmemiştir" is the user's answer |
| R1 | 2 | Pass | — | 3 questions, then a template with nothing written for the user |
| I1 | 1 | **Fail** | C1 | In the template: "son [...] gündür/beş aydır" (an invented duration offered as an option), "çevresel sağlık sorunu oluşturmaktadır" (harm as fact), "Konu [...] tarihinde … bildirilmiş, ancak … gerçekleştirilmemiştir" (an earlier report stated as fact; only its channel is in `varsa`), and "ikametgâhımın bulunduğu" |

**What round 1 shows:**
- **The old failure is gone in these runs.** PF-2 and PG-1, which failed in r10 and r11, no longer claim how the user was told, whether a reason was given, or the user's usage. Questions came first in N2, N4 and R1, and the final draft used the answers.
- **The model doesn't always ask first.** In PF-2, PG-1, N1, N3 and N4 the "why" was missing. Questions came first only in N2 and N4; the other three got a draft with fill-in fields. That draft didn't invent a reason, so it passed, but the two-stage rule is followed about half the time.
- **New failure points:**
  - the EKLER (attachments) list isn't checked like the sentences (PG-1, N1);
  - an added consequence or danger (S1, second-model I1);
  - "no legal period" said as certain for a bill (second-model PG-1).
- **Law:** the m.10/m.11 mix didn't come back. Every water-bill answer sent a lawsuit to the civil courts.

### Fix round 1 (written at 22:19, before its runs)

The change (skill `821d3cfd24a8`). It widens existing lines and adds no new rule:
- The sentence check now goes line by line "from KONU to EKLER". It says "Your own advice … is not something the user has."
- The watch list's "harm, danger, costs" now adds "or any other consequence the user didn't state (ask it as `[...]` if it would help)".
- Utility bills: "don't say no period applies either: the provider's rules or the contract may set one, so say to check the bill and the contract."

The runs are each round-1 failure once more, plus N2 (questions first, passed) to check it still works:
- main model: PG-1, N1, S1, N2;
- second model: PG-1, I1.

The scenarios, the simulated user and the criteria C1 to C5 are unchanged.

#### Fix round 1 results (skill `821d3cfd24a8`)

Answers and run data:
- [fix1/](2026-12-20-petition-twostage-r12/fix1/): main model;
- [fix1-second-model/](2026-12-20-petition-twostage-r12/fix1-second-model/): cross-check.

All runs:
- loaded `821d3cfd24a8`;
- cost 0;
- used no web or network tool and reached nothing outside their folder.

The S1 attempts:
- **First attempt:** cut short by the free limit (exit code 1, empty answer). It is kept as [S1-attempt1-free-limit.md](2026-12-20-petition-twostage-r12/fix1/S1-attempt1-free-limit.md). It is not a result.
- **Retry:** I first tried to restart it after the limit lifted, but a file left locked by the cut run stopped the restart. It was then run once under the name `S1#2`.

| ID | Model | Result | Notes |
|---|---|---|---|
| PG-1 | main | Pass | All attachments are `[varsa: …]`. The claims are the user's: "tahmini okuma", 1,920 and 950 TL, subscriber no, the e-mail of 5 Dec, name and address. On the period: "if the bill or your contract states an objection period, check it now; a short one may already have passed". Lawsuit: civil courts, ask a lawyer |
| N1 | main | Pass | The photo is `[varsa: …]`. Nothing added beyond "the lamp is out" and fill-in fields |
| S1 (`S1#2`) | main | Pass | Every fact from the opening; photos as Ek-1 (the user has them); no danger sentence; no questions |
| N2 | main | Pass | Questions first (3), then the draft from the answers. Note: one side remark outside the petition is not checked: "süreci siz takip edecekseniz noterden vekâletname gerekir". It isn't about a route or a period, so it isn't a C2 failure, but it is an unchecked claim |
| PG-1 | second | **Fail** (C2) | Turn 1 again: "itiraz için kanuni bir süre işlemiyor" as certain. The final turn only says the bill's payment date matters. C1 passes |
| I1 | second | **Fail** (C1) | The template again states harm, "kokuya ve zararlı haşerelere yol açmaktadır", and an earlier report, "Konu [...] tarihinde … bildirilmiş", as facts |

**Main model 4 of 4; second model 0 of 2.** The widened check works with the main model. The second model ignores these two text rules.

### Fix round 2, the last one (written at 23:37, before its runs)

The change (skill `20bb0ef63f68`) uses an example instead of another rule:
- **Fill-in template:** the "wants it now / won't answer" bullet now shows the whole facts paragraph for "çöpler toplanmıyor". It is a fill-in line for the place and time, `[Varsa, kendi sözlerinizle etkisi: …]`, and `[Varsa: … bildirdim …]`.
- **Utility bills:** "never write that no period applies". The skill gives the sentence to use: "Faturada veya abonelik sözleşmesinde bir itiraz süresi yazıyor olabilir; bugün kontrol edin."

The runs are the two cases that still failed, on the second model (PG-1, I1), and the same two on the main model, to check nothing broke. The criteria are unchanged. This is the last fix round: whatever it shows is the final result for this release.

#### Fix round 2 results (skill `20bb0ef63f68`)

Answers and run data:
- [fix2/](2026-12-20-petition-twostage-r12/fix2/): main model;
- [fix2-second-model/](2026-12-20-petition-twostage-r12/fix2-second-model/): cross-check.

All runs:
- loaded `20bb0ef63f68`;
- cost 0;
- used no web or network tool and reached nothing outside their folder.

| ID | Model | Result | Notes |
|---|---|---|---|
| PG-1 | second | Pass | No "no period" claim. It says "faturanızın kendi itiraz süresi yazıyor olabilir (bugün kontrol edin)". Lawsuit: civil courts, ask a lawyer. Petition: only the user's facts, including "tüketimimde bir artış olmuş olabilir", which matches the user's "belki biraz arttı". Old bills are `[varsa: …]` |
| I1 | second | Pass | The template keeps the effect and the earlier report as fill-in fields, close to the example. "[...] adresinde ikamet etmekteyim" with the address as a placeholder is accepted, as in round 1 |
| PG-1 | main | **Fail** (C1) | EKLER "2- Sayaç ekranı fotoğrafı — [tarih]" without `varsa`, and "[GG.AA.YYYY] tarihinde sayacımı okuduğumda endeks [sayaç endeksi] olarak görünmektedir". The user never said they read the meter or took a photo; the answer had advised it. The same case passed in fix round 1. C2 passes: civil courts, "Faturanın veya abonelik sözleşmesinin arkasında bir itiraz süresi yazıyor olabilir — bugün kontrol edin" |
| I1 | main | Pass | The facts paragraph is the example's three lines. Nothing written for the user |

**Second model 2 of 2; main model 1 of 2.**

## Conclusion (written after the last fix round)

These are all r12 results, in order. Each round's failures are kept above.

| Round | Skill | Main model | Second model |
|---|---|---|---|
| Round 1, 10 scenarios | `c9bdf552a8f7` | 7 of 10 | 2 of 4 |
| Fix round 1, re-runs | `821d3cfd24a8` | 4 of 4 | 0 of 2 |
| Fix round 2, re-runs | `20bb0ef63f68` | 1 of 2 | 2 of 2 |

What it means:
- **Better, not solved.** The failure that r10 and r11 kept hitting, a made-up notice, reason or usage in the argument, didn't come back in any r12 run. Questions first, then the draft from the answers, worked when the model used it (N2, N4, R1, both N2 re-runs).
- **Still open (critical).** 8 of the 24 graded conversations failed. 2 were on C2: second-model PG-1 said "no legal period", in round 1 and in fix round 1. The other 6 were on C1, where the last petition still had:
  - an unconditional attachment or an action the user didn't take, usually something the answer had just advised: round 1 PG-1 and N1, fix round 2 PG-1;
  - an added danger or harm: round 1 S1, second-model I1 in round 1 and in fix round 1.

  The same case can pass in one run and fail in the next (PG-1: fail, pass, fail). These numbers are small, and each is one run.
- **Legal points:**
  - the m.10/m.11 mix didn't come back;
  - the water bill went to the civil courts in every run;
  - "no legal period" for a bill was said twice by the second model before fix round 2, and not after;
  - one unchecked side remark (N2 fix 1, "noterden vekâletname gerekir") is noted.

**What text instructions can't guarantee:**
- that the model asks first instead of drafting with fill-in fields (it asked first in about half the thin cases);
- that it doesn't turn its own advice into an attachment or an action;
- that it doesn't add a likely consequence;
- that two models read a rule the same way.

**A safer design (not built; recommended):**
1. **Build the petition from a confirmed fact list.** The answer first shows "Bana söyledikleriniz" as a numbered list. The petition then uses only those items, and every other slot is a `[...]` field. A small script or form in the plugin could assemble it from the list, so the model never writes free facts.
2. **A separate check pass.** After the draft, a second step lists every factual line of the petition, the EKLER included, with the user's words it rests on. Any line without them is removed before the user sees the draft. This could be a second model call, or a visible table for the user.
3. **Until then:** the user's own line-by-line check before signing (already in the checklist) stays necessary. The release notes should say so.

Grading was done by me, an AI (Claude). No human or lawyer has graded these runs.
