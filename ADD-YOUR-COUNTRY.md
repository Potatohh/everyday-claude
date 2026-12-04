# Add your country

**You've dealt with paperwork in your country: cancelling a contract, complaining to the council, asking a public office for a document. Turn what you learned into a skill, so the next person gets it right the first time.**

- ⏱️ **Time:** 15 minutes if you share what you know and we help with the rest, about 45–90 minutes if you write the whole skill, or 10 minutes for a single line.
- 💻 **No coding.** It's one text file, and you can do everything in your browser.
- 🏷️ **Credit:** your GitHub name goes into the country table on the [README](README.md#countries) and at the bottom of the skill.
- 🧪 **We test it for you.** After you open a pull request, we run your skill against a tricky request with a fresh AI agent and post the results, usually within a few days. You'll know it works before it's merged.

## Know how it works, but not the law? Start here (about 15 minutes + one click later)

You don't need to know paragraph numbers. **Practical knowledge is the valuable part**: what to write, where to send it, what people get wrong.

1. Open a [country skill issue](https://github.com/Potatohh/everyday-claude/issues/new?template=country-skill.yml) and describe, in your own words (any language is fine):
   - the steps you took, in order
   - where you sent it, and how
   - what went wrong or what people usually get wrong
2. We draft the skill from your notes, look up the official sources, and post the finished file in the issue for you to check.
3. You fix anything that doesn't match your experience, then **add the file yourself** with [step 3 below](#3-create-your-file) (copy, paste, "Create pull request"). That way you're the author of the pull request, and your name goes in the country table.

## Short on time? The 10-minute version

Add one row for your country to the **country notes** table in the [formal-letter skill](skills/formal-letter/SKILL.md#step-4--country-notes-only-use-when-certain): which consumer law is safe to mention, and where people escalate a complaint. Include an official link. See [issue #15](https://github.com/Potatohh/everyday-claude/issues/15).

## Write the whole skill yourself, in 5 steps

### 1. Pick one task, and claim it

Pick **one** piece of paperwork you understand well, ideally because you've done it yourself. Good examples:

- Cancelling a phone, gym or internet contract
- A complaint or request to a city council or municipality
- Asking a public office for information (freedom of information)
- Challenging a parking or traffic fine
- A deposit-return letter to a landlord

Check the [country table](README.md#countries) and the [open country tasks](https://github.com/Potatohh/everyday-claude/issues?q=is%3Aissue+is%3Aopen+label%3Acountry-skill) first. If there's an issue for your task, comment **"I'm on it"**. If there isn't, [suggest it](https://github.com/Potatohh/everyday-claude/issues/new?template=country-skill.yml) so nobody else starts the same thing.

### 2. Copy the template

Open the [country skill template](templates/country-skill/SKILL.md), click the **Copy raw file** button (two overlapping squares, top right of the file), and keep it in your clipboard.

### 3. Create your file

1. Go to the [skills folder](skills/) and click **Add file → Create new file**.
2. Name it `your-country-your-task/SKILL.md`, lowercase with hyphens, e.g. `germany-kuendigung/SKILL.md`. Typing the `/` creates the folder.
3. Paste the template and replace every `[BRACKETED]` part. [turkey-official-petition](skills/turkey-official-petition/SKILL.md) is a finished example you can copy from.

**About facts:** every law, deadline and fee needs an **official** source link in the *Sources* section. Can't find the law behind a rule? Write the rule, add `[source needed]`, and we'll help in the review. If you're not sure about something, leave it out. You may use Claude to help you write, but you're responsible for every fact, so check each one against its source.

### 4. Open a pull request

1. Click **Commit changes…**, then **Propose changes**, then **Create pull request**. If GitHub first asks you to fork (make your own copy), say yes. Every click, step by step: [Your first pull request in 5 minutes](CONTRIBUTING.md#your-first-pull-request-in-5-minutes-browser-only).
2. The pull request form asks for two things. Fill them in:
   - **One tricky test request:** something a real person would type, where a quick answer would go wrong (for example a deadline people often miss).
   - **What a correct answer must include:** 3–5 short points.

### 5. We test, you fix, we merge

Usually within a few days, we'll run your skill against your test request (and one of ours) with a fresh AI agent and post the result as a comment. Your test request is then added to [evals/test-cases.md](evals/test-cases.md), credited to you. If something fails, we'll say exactly what. Once it passes, we merge it and add you to the country table.

**Want to test it yourself first?** (optional, needs Claude Code) Put your file in `skills/<name>/SKILL.md` in a copy of this repo, start a new Claude Code session in that folder, and type:

```
Read skills/<name>/SKILL.md and follow it exactly to answer this request: "<your tricky test request>". Then check your answer against these points and say PASS or FAIL for each: <your 3-5 points>.
```

Questions at any step? Ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a). No question is too basic.

## What we check before merging

- [ ] Does one job, and the `description` says when to use it
- [ ] Every legal fact has an official source; nothing invented
- [ ] Asks for missing information instead of guessing
- [ ] Says when a lawyer or professional is needed
- [ ] Has a worked example
- [ ] Passes the test request
