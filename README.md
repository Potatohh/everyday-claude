# Everyday Claude

**The plain-English guide to Claude and Claude Code for people who don't code — plus ready-to-use skills for everyday work.**

Most Claude Code resources are written by developers, for developers. This one isn't. If you want Claude to help with letters, emails, paperwork, documents and small automations — without learning to program — start here.

🌍 **Translations:** [Türkçe](translations/tr/README.md) · [Español](translations/es/README.md) · *your language? [Add it!](CONTRIBUTING.md#translate-the-guides)*

---

## Contents

- [Guides](#guides)
- [Ready-made skills](#ready-made-skills)
- [See it in action](#see-it-in-action)
- [Install the skills](#install-the-skills)
- [How we test the skills](#how-we-test-the-skills)
- [Contributing](#contributing)

## Guides

New to all this? Begin with **[Start here](guides/00-start-here.md)**.

| # | Guide | What you'll learn |
| --- | --- | --- |
| 0 | **[Start here: your first 15 minutes](guides/00-start-here.md)** | Do you need Claude Code? Install, a practice folder, three safe first tasks |
| 1 | [What is Claude Code?](guides/01-what-is-claude-code.md) | Claude vs. Claude Code, and what non-coders can do with it |
| 2 | [Installing plugins](guides/02-installing-plugins.md) | Finding, installing and removing plugins safely |
| 3 | [What is MCP? Cleaning up unused servers](guides/03-what-is-mcp.md) | Listing and removing MCP servers |
| 4 | [Saving tokens](guides/04-saving-tokens.md) | Effort levels, UltraCode, and making your usage limit last |
| 5 | [Security: check your settings](guides/05-security.md) | The risk of "free Claude" proxy setups |
| 6 | [What is a skill and how do I write one?](guides/06-writing-skills.md) | Writing your own skill without code |
| 7 | [Glossary](guides/07-glossary.md) | Token, MCP, prompt, repo… in plain English |
| 8 | [Using these skills in the Claude app](guides/08-skills-in-the-claude-app.md) | Download a ZIP and upload it: no Claude Code needed |
| 9 | [Privacy: what to share, and what not to](guides/09-privacy.md) | What never to paste, placeholders, and the privacy settings that matter |
| 10 | [Summarise a long PDF or document](guides/10-summarise-a-pdf.md) | Drag in a file, paste a ready-made request: works on the free plan |

## Ready-made skills

A skill is a plain-text instruction file that teaches Claude how to do one specific job. Once installed, Claude uses it automatically when a matching request comes up. **Every skill replies in whatever language you write in.**

| Skill | What it does |
| --- | --- |
| [formal-letter](skills/formal-letter/SKILL.md) | Complaint, request and appeal letters to companies, landlords, schools and government offices |
| [professional-email](skills/professional-email/SKILL.md) | Turns rough notes into a short, polite, clear work email |
| [resume-builder](skills/resume-builder/SKILL.md) | Builds or improves a resume and cover letter for a specific job |
| [plain-language](skills/plain-language/SKILL.md) | Explains contracts, legal letters, medical or technical text in simple words |
| [meeting-notes](skills/meeting-notes/SKILL.md) | Turns messy notes or transcripts into decisions, tasks and open questions |

### Country-specific skills

Official paperwork looks different in every country. These skills follow a specific country's format. **Add yours!**

| Skill | Country |
| --- | --- |
| [turkey-official-petition](skills/turkey-official-petition/SKILL.md) | 🇹🇷 Türkiye — *dilekçe* to public institutions |

## See it in action

You write something rough, the skill does the rest. An example with **professional-email**:

**You type:**

> email to my manager. cant come thurs, dentist. will finish report wed instead. can someone cover the 10am client call

**Claude replies with:**

> **Subject:** Out on Thursday: report moved to Wednesday
>
> Hi Sarah,
>
> I have a dentist appointment on Thursday, so I won't be in that day.
>
> To keep things on track, I'll finish the report on Wednesday instead. Could someone cover the 10am client call on Thursday? I'm happy to brief them on Wednesday.
>
> Thanks,
> Alex

The skill asks for anything it can't guess (like your manager's name) instead of inventing it. Every skill works in whatever language you write in.

## Install the skills

**Use the Claude app (claude.ai or desktop)?** Download a skill as a ZIP and upload it in settings. No Claude Code needed: [step-by-step guide](guides/08-skills-in-the-claude-app.md).

**Use Claude Code?** Install all skills in one step. Inside Claude Code, type:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

## How we test the skills

Every skill is written to an expert standard (see [the skills guide](guides/06-writing-skills.md)), then tested before release:

1. **Tricky test requests.** Each skill has realistic requests where a quick answer goes wrong, for example a traffic fine challenged at the wrong office, or a contract deadline that crosses a leap year. Each request has written pass criteria.
2. **A fresh, independent tester.** A new Claude agent that has only the skill files answers each request, and a separate agent grades the answer against the criteria.
3. **Fix and re-run** until every case passes.

To be clear about the limits: each case is a single run, graded by an AI agent against written criteria, not by a lawyer or doctor. The skills tell users to check important things with a professional. Any change to a test's criteria is logged in [test-cases.md](evals/test-cases.md#changes-to-the-pass-criteria).

The test cases and grading logs are public: [evals/](evals/). Found a case where a skill gets it wrong? [Open an issue](https://github.com/Potatohh/everyday-claude/issues/new/choose) and we'll add it as a test.

## Contributing

This project grows through its community, and **you don't need to know how to code.** Fix a typo, add a glossary term, share a skill that works for you, add your country's paperwork template, or translate the guides into your language.

- How to contribute (even straight from your browser): [CONTRIBUTING.md](CONTRIBUTING.md)
- Easy tasks to start with: [TASKS.md](TASKS.md)
- Share one way you use Claude (5 minutes): [USE-CASES.md](USE-CASES.md)

**Have a question?** Ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a). No question is too basic, and you don't need to know Git.

## License

[MIT](LICENSE). Use it, share it, change it.

This is an independent community project and is not affiliated with Anthropic.
