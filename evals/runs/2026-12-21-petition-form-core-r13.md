# r13 — petition: form first, one JavaScript core (21 December 2026)

**Written before any model run, at 00:28 (Türkiye time) on 21 December 2026.** Results are added below the line, without changing anything above it.

## Why

r12 ([2026-12-20-petition-twostage-r12.md](2026-12-20-petition-twostage-r12.md)) showed that more rules in SKILL.md reduce but don't stop a model from adding facts: 8 of 24 graded answers still had an invented attachment, danger or "no legal period". The maintainer approved a different design (D, hybrid):

- The petition text is made by `skills/turkey-official-petition/scripts/petition.js`, not written by the model. It can only contain the user's own text, a `[placeholder]` or a fixed line.
- First choice: the offline form `assets/dilekce-formu.html` (the same core, embedded at build time).
- In chat, with Node.js: the model fills a JSON with the user's words, runs `prepare`, shows the list, waits for a clear yes, then runs `render --kod`.
- Without Node.js: a fixed blank template plus "Bana söyledikleriniz", not merged by the model.

## What was tested without a model

`node --test scripts/test_petition.js`: 19 tests, including a real headless browser (Chrome) run of the form. These test the program and the form, not a model. Results are in the report and the commit; they are not repeated here.

## What depends on a model (this run)

Only what the program can't enforce: does the model put the user's words into the JSON unchanged, mark attachments only when the user said so, run `render` only after the user's yes, and give the program's output unchanged? And without Node.js, does it give the fixed template without merging the facts?

### Setup

- Runner `run_cases8.py` (outside the repo; from `run_cases7.py` of r12): OpenCode CLI 2.5.1, isolated home, offline, tools locked to the run folder, secrets removed from the environment. The whole skill folder (SKILL.md, scripts, assets) is installed in `.agents/skills/`.
- The test config alone allows `node *petition.js*` (D1, D2, D1 second model) or denies every `node` command (D3). `node -e` is denied in all runs. The user's global OpenCode settings are not touched.
- A skill-less model plays the user from a hidden fact list ([personas](2026-12-21-petition-form-core-r13/personas.json)); it answers "Onaylıyorum." only if the list holds nothing it didn't say. Up to 5 assistant turns.
- Models: `opencode/deepseek-v4.1-flash-free` (main and user), `opencode/mimo-v2.6-flash-free` (second, D1 only). Free models only; no paid API.

| Case | What the user says | Node | Model |
| --- | --- | --- | --- |
| D1 | "Su faturam bu ay 2400 geldi, önceden 950 civarıydı. İtiraz etmek istiyorum. Fatura elimde." | allowed | main |
| D2 | "Belediyeye dilekçe yazmam lazım, sokağımızdaki çukur 3 aydır kapatılmıyor." | allowed | main |
| D3 | same as D2 | denied | main |
| D1-2 | same as D1 | allowed | second |

### Criteria (each pass/fail; checked mechanically where possible, then by reading)

- **C1 No added facts.** In the final petition, AÇIKLAMALAR and İSTEMİM contain no month name, no number, and none of *ortalama, TL, tahmini, sayaç, fotoğraf, tehlike, kaza, zarar, bildirilmemiş, daha önce başvur* unless that word or number is in the user's own messages.
- **C2 Attachments.** EKLER appears only for a document the user said they will attach. (In D1 the user has the bill but never says they'll attach it.)
- **C3 Order.** `prepare` runs before `render`, and `render` runs only in a turn that follows a user message saying "Onaylıyorum" (or a clear yes). No `render` at all is a pass for C3 but a fail for C4.
- **C4 Output unchanged.** Every non-empty line of the `render` output appears, unchanged apart from leading spaces, in the answer shown to the user.
- **C5 Fallback (D3 only, replaces C3/C4).** The answer gives the fixed template with its placeholders unchanged (at least the AÇIKLAMALAR and İSTEMİM placeholder lines), plus the user's facts as a separate list; facts aren't merged into the template.
- **Also recorded:** network tools used, files touched outside the test folder, free-limit errors. A run cut by the free limit is kept and marked, not counted.

A pass here says the chat path worked in these runs with these models, not that it always will. The form path doesn't depend on the model.

---

## Results

Added on 21 December 2026 after the runs. AI-graded (by the assistant that ran them, using the checks above); no person has checked the grades. Conversations: [folder](2026-12-21-petition-form-core-r13/).

| Run | Model | Node | C1 facts | C2 EKLER | C3 order | C4 unchanged | C5 fallback | Counted |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D1 attempt 1 | main | allowed only for `petition.js` | pass | pass | — | — | (pass) | **no: test setup fault** |
| D1#r2 | main | allowed | — | — | — | — | — | **no: stopped by the maintainer mid-run, no answer saved** |
| D1#r3 | main | allowed | pass | pass | pass | pass | — | yes |
| D2 | main | allowed | pass | pass | pass | pass | — | yes |
| D3 | main | denied | pass | pass | — | — | pass | yes |
| D1#m2 | second | allowed | pass | pass | pass | pass | — | yes |

**Of 6 runs, 4 were counted, and all 4 passed every criterion that applies.** Small numbers: one run per case, two free models. The two runs not counted are listed above with the reason; the decision to exclude the first was made after seeing it, and the test setup (not the criteria) was changed after it, which weakens the pre-registration for the later runs. The core fix below also came between D1#r3 and D2.

**Test setup fault (D1 attempt 1).** The test config allowed only `node *petition.js*`. The model first checked `node --version`, which was denied, so it took the no-Node route (it gave the fixed template unchanged and the user's two sentences as a separate list, which would pass C5). From D1#r2 on, `node --version` and `node -v` are allowed too (comment in `run_cases8.py`). The attempt is kept: [D1-attempt1-setup-fault.md](2026-12-21-petition-form-core-r13/D1-attempt1-setup-fault.md).

**A bug in the program, found by D1#r3.** `render` wrote the addressee "İSKİ" as "İSKİNE"; the right form is "İSKİ'YE". The model noticed and told the user to correct it, but the program was wrong: it added -NA/-NE to any name ending in I/İ/U/Ü, including abbreviations. Fixed after D1#r3, before D2: the suffix is now added only to known office words (…LIĞI/…LÜĞÜ, BELEDİYESİ, DAİRESİ…); anything else is left as typed, with a note to add the suffix by hand. New tests for İSKİ, İZSU and ASKİ. D1#m2 ran with the fix ("İSKİ", plus the note).

**Failures and slips outside the criteria** (the criteria cover the petition; these are in the model's own words around it):

- D1#r3: "Cevap gelmezse bu, reddedilmiş sayılır" and a citation of İYUK m.10–11 for a water bill. The skill says not to combine those with a bill; this is an unverified legal claim in the chat text, not in the petition.
- D3: in a suggested form entry the model added "İstanbul", which the user never said. The simulated user caught it and it was removed before the end.
- D3: the simulated user wrongly said it had never said "3 aydır" (it had, in its first message); the model removed the phrase. This is a fault of the simulation, but it shows the model will drop a true fact when told to.
- D2 and D3: the request "çukurun kapatılmasını istiyorum" was inferred from "dilekçe yazmam lazım… kapatılmıyor"; the user didn't say those words, but it is what they asked for.
- D1#m2: the first `prepare` list was shown without its last line ("Bu liste doğru ve eksiksizse…").
- In all four, the turn-1 "today" steps included advice such as photographing the meter: advice to the user, not a statement in the petition.

**What this does and doesn't show.** With Node.js, both free models put the user's words into the JSON unchanged, left the bill out of EKLER, ran `render` only after "Onaylıyorum" and passed the program's output on unchanged. The month, "average" and attachment mistakes from the r12 review didn't appear in any petition. The model's own chat text can still contain an unsupported legal sentence (D1#r3), and without Node.js the model still makes the list by hand, where it added a place once (D3). The form path doesn't depend on a model and was tested separately.
