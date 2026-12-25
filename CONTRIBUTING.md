# Contributing

Thanks for wanting to help! **You don't need to know how to code.** Everything here is plain text.

## Ways to contribute

| Contribution | Difficulty | Example |
| --- | --- | --- |
| ⭐ **Review a skill** | Medium (about 30 min) | You're a lawyer, advocate or caseworker, or have been through it: [REVIEWING.md](REVIEWING.md) |
| ⭐ **Add your country** | Medium (45–90 min) | How a piece of paperwork is done where you live: [ADD-YOUR-COUNTRY.md](ADD-YOUR-COUNTRY.md) |
| Fix a typo or unclear sentence | Very easy | Spotted a mistake in a guide? Fix it |
| Add a glossary term | Easy | Add a row to [the glossary](guides/07-glossary.md) |
| Update a guide | Easy | A menu name changed? Update it |
| Translate the guides | Easy–medium | See [Translate the guides](#translate-the-guides) |
| Add a new skill | Medium | Share a skill that works for you |

Ready-made tasks: [TASKS.md](TASKS.md) and issues labelled `good first issue`.

## Your first pull request in 5 minutes (browser only)

Never used GitHub? This is the whole process. No downloads, no Git, no command line.

**Pick a 5-minute task first:** the [5-minute tasks in TASKS.md](TASKS.md#5-minute-tasks) each change one or two lines in one file and say exactly where. Comment "I'm on it" on the issue; if there's no pull request after 7 days, the task is open to others again.

1. **Sign in** to GitHub (a free account is enough).
2. **Open the file** the task names, for example [guides/07-glossary.md](guides/07-glossary.md).
3. Click the **pencil icon** (✏️, "Edit this file") at the top right of the file. GitHub asks you to make your own copy first (the message says something like *"You need to fork this repository"*). Click the green **Fork this repository** button. This is normal and safe.
4. **Make your change** in the text box. Copy the style of the lines around it (for a table row, keep the `|` characters).
5. Click the green **Commit changes…** button. In the box that opens, write a short title like `Add "artifact" to the glossary`, then click **Propose changes**.
6. On the next page click **Create pull request**, and on the page after that click **Create pull request** again.

Done. That's a pull request (PR): a proposed change we can review.

**What happens next:** we usually reply within a few days. If something needs changing, we'll explain it in plain words. When it's merged, your name appears in the [contributors list](README.md#contributors) and on the repo's contributors page.

**Checked something, but nothing needs changing?** For example, you tried guide 8 and the menu names are still right. Post it as a comment on the task's issue: what you checked, where (app, phone or computer, language) and when. That's useful and we thank you there, but GitHub's contributors list only counts merged pull requests.

Screen looks different from these steps, or stuck? That's fine: GitHub changes its buttons now and then. Comment on the task's issue or ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a), and say which step number you're on.

## Translate the guides

Translations live in `translations/<language-code>/` — see [Spanish](translations/es/README.md) for an example.

1. Create a folder with your language's [ISO 639-1 code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), e.g. `translations/es/`. Add a region only when it matters, e.g. `pt-br`, `zh-cn`.
2. Translate `README.md` first, then the guides, one pull request per file or a few files at a time.
3. Add your language to the "Translations" line at the top of the main README.
4. In your pull request, say which version of the English page you translated (the date, or the commit link from the file's **History** page), so the next update knows what changed since.

Translate the meaning, not word for word. Keep commands and file names unchanged.

**What we check before merging a translation:** a native speaker could have written it; links, warnings and the "not legal advice" note are kept; nothing is added or left out. We may ask a second speaker or back-translate a few paragraphs to check. Raw machine translation (pasted from a translation tool or AI without a native speaker's careful edit) is closed after one round of feedback, because people rely on these pages for real paperwork.

## Changing a letter form

The forms are built from source files, so edit only the source: `scripts/us_letter_form/` for the US form, `scripts/petition_form/` and `skills/turkey-official-petition/scripts/petition.js` for the Turkish one. If you work in the browser and can't run the build script, open the pull request anyway: the automatic check will say a copy is out of date, and a maintainer rebuilds it. The US form's program also writes the sample letters on three website pages (`docs/us/`), so after changing it run `node scripts/build_us_pages.js` too; the text of those pages is in that script. The US form takes its style from the Turkish form, so a style change needs both build scripts. For a legal sentence, link the official source.

## Adding a skill

**Country skill?** Follow [ADD-YOUR-COUNTRY.md](ADD-YOUR-COUNTRY.md) and start from the [country template](templates/country-skill/SKILL.md). You don't need to edit `plugin.json` or the README: we do that when we merge.

**General skill** (not tied to a country)? Skills in this repo follow **the expert standard**. Please read [the skill guide](guides/06-writing-skills.md#the-expert-standard-how-skills-in-this-repo-are-written) before writing one.

1. Create a folder under `skills/` with a short, lowercase, hyphenated name: `skills/lease-checker/`. Country-specific skills start with the country: `skills/germany-tenancy-complaint/`.
2. Add a `SKILL.md`. Use the existing skills as models.
3. Add the folder to the `skills` list in `.claude-plugin/plugin.json`.
4. Add a row to the skill table in `README.md`.
5. Add test cases for it in [evals/test-cases.md](evals/test-cases.md) (see [Adding a test case](#adding-a-test-case)).

In your pull request, tell us:

- What the skill does and who it's for
- **Your sources** for any facts (deadlines, laws, formats) — official sources preferred
- That you tested it, with one example request and output

### Acceptance checklist

- [ ] Does one job, and the `description` says clearly when to use it
- [ ] Asks for missing information instead of guessing
- [ ] Includes at least one realistic worked example
- [ ] Every legal/medical/financial fact has a source; nothing invented
- [ ] Says when a professional is needed
- [ ] Doesn't collect unnecessary personal data or send data anywhere
- [ ] Reviewed through an expert's eyes and tested on 3+ realistic requests (general skills; for country skills we run the tests)
- [ ] If adapted from another project, credits the source and respects its license

### Adding a test case

A test case is a realistic request plus what a good answer must do. Add it under the skill's `## <skill-name>` section in [evals/test-cases.md](evals/test-cases.md), copying the cases around it:

```markdown
### RB-5 — Short title

*Added <date>, not yet run with a model.*

> The request, written the way a real person would type it (made-up details only).

Pass criteria:
- [ ] One thing a good answer must do
- [ ] One thing it must not do
```

- Use the skill's prefix and the next free number (no gaps, no repeats). A case that checks which skill gets picked goes under `## routing` (prefix `RT`).
- Then update the count in the README sentence "**N written test cases covering all M skills**", including how many haven't been run yet.
- `python scripts/validate.py` checks all of this and tells you what doesn't match. If you can't run it, the check runs on your pull request.
- Never put a real person's details in a test case.

## Writing style

- Plain English, short sentences, talk to the reader as "you".
- Explain any technical term the first time it appears.
- Put commands and file names in `code formatting`.

## Code of conduct

Be kind. Nobody's question is "too basic" here. This project exists for beginners.

The full rules, and how to report a problem privately, are in the [Code of Conduct](CODE_OF_CONDUCT.md).

Stuck or unsure? Ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a).
