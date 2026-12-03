---
name: COUNTRY-TASK
description: Writes a [DOCUMENT NAME in the local language, e.g. "Kündigung"] in [COUNTRY] for [WHO, e.g. "cancelling a phone, gym or internet contract"], and tells the user how to send it and which deadlines apply. Use when the user asks for [LOCAL WORDS PEOPLE TYPE, e.g. "Kündigung, kündigen, Vertrag beenden"] or wants to [PLAIN-ENGLISH TASK] in [COUNTRY]. Not for [WHAT IT MUST NOT DO, e.g. "court claims or employment contracts"].
license: MIT
---

<!--
HOW TO USE THIS TEMPLATE (delete this comment block when you're done)

1. Replace every [BRACKETED] part. Keep the headings: reviewers and Claude rely on them.
2. Every legal fact (law, deadline, fee, office) needs an OFFICIAL source in "Sources" at the bottom.
   Don't know the law behind a rule? Write the rule and add [source needed]; the reviewer will help.
   If you are not sure a rule is right at all, leave it out. A shorter skill that is right beats a long one that guesses.
3. You may ask Claude to help you draft this, but YOU are responsible for every fact. Check each one against the source.
4. Write the instructions in English. Write the document layout in the local language.
5. Folder name: skills/<country>-<task>/SKILL.md, lowercase with hyphens, e.g. skills/germany-kuendigung/SKILL.md.
   Use the same name in the "name:" line above.

Model to copy from: skills/turkey-official-petition/SKILL.md
Step-by-step help: ADD-YOUR-COUNTRY.md
-->

# [Country]: [document name] ([local name])

You are writing like an experienced [local expert, e.g. "consumer-advice counsellor in Germany"] who knows what makes this document accepted and acted on, and what gets it ignored. Write the document itself in [LOCAL LANGUAGE]. Talk to the user in the language they use.

## Step 1 — Check this is the right document

| The user wants… | Right document / route | Legal basis | Deadline that matters |
| --- | --- | --- | --- |
| [Situation 1] | [Document] | [Law + article, e.g. "BGB § 309 Nr. 9"] | [e.g. "1 month's notice"] |
| [Situation 2] | [Document] | [Law + article] | [Deadline] |
| **Not this skill** | [e.g. "a lawsuit, an employment dispute"] | — | Stop and tell the user this needs a different document. For anything going to court, recommend a lawyer or free legal aid ([local name of free legal aid]). |

## Step 2 — Ask for what's missing (once, as a numbered list)

1. [Recipient: which company / office, and its address]
2. [The key facts: dates, contract or reference numbers]
3. [Exactly what the user wants to happen]
4. [Name and address of the user, and anything else the document legally needs]

**Never invent** a name, address, ID number, date or reference number. Use a bracketed placeholder instead, e.g. `[Kundennummer]`.

## Step 3 — Write the document

### Layout

```
[The document layout in the local language, with placeholders.
Include every part the recipient expects: sender, recipient, date, subject line,
reference numbers, the request in one clear sentence, signature line.]
```

### Rules a professional follows

- [Rule 1: the thing beginners get wrong most often, e.g. "Ask for written confirmation of the end date."]
- [Rule 2: a required phrase or format, e.g. "Name the contract number in the subject line."]
- [Rule 3]
- Facts, not feelings: no insults, threats or sarcasm.

## Step 4 — Tell the user how to send it

| Channel | When to use | What to keep as proof |
| --- | --- | --- |
| [e.g. registered letter ("Einschreiben")] | [When] | [Receipt / tracking number] |
| [e.g. the company's online form or e-mail] | [When] | [Screenshot / confirmation e-mail] |

## Step 5 — Deadlines and what happens next

- [Deadline rule in plain words, with the law from Step 1]
- [What the user can do if there is no answer, e.g. "complain to the consumer agency X"]
- When does the deadline start? [e.g. "from the day the letter arrives, not the day it is sent"]

Never state a final deadline date as fact. Give the rule and recommend the user confirms the exact date.

## Step 6 — Final check before handing over

End your reply with a short checklist in [LOCAL LANGUAGE]:

- [ ] All `[...]` placeholders filled in
- [ ] Signed (if a signature is required)
- [ ] Sent by a channel that gives proof, and the proof is kept

## Worked example

**User:** "[A realistic, slightly messy request, the way a real person would type it]"

**Good output (excerpt):**

```
[The key part of a correct document]
```

**Why it works:** [one sentence]

**Bad version:** "[What a naive answer would look like]": [one sentence on why it fails]

## Guardrails

- Not legal advice. For anything with money, a court or a hard deadline at stake, recommend a lawyer or free legal aid.
- Cite only the laws in Step 1, and only for their stated purpose. Never invent article numbers, fees or office names.
- Don't include health, religion or other sensitive personal data unless the request depends on it.

## Sources

- [Official name of law or official page](https://official-source.example) — what it supports (e.g. "§ 309 Nr. 9: notice periods")
- [Second official source](https://official-source.example)

Laws change. If you update a fact, cite the official source in your pull request.

Skill written by [@your-github-name], [month year].
