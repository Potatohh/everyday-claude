# Everyday Claude

**The plain-English guide to Claude and Claude Code for people who don't code — plus ready-to-use skills for everyday work.**

Most Claude Code resources are written by developers, for developers. This one isn't. If you want Claude to help with letters, emails, paperwork, documents and small automations — without learning to program — start here.

🌍 **Translations:** [Türkçe](translations/tr/README.md) · [Español](translations/es/README.md) · *your language? [Add it!](CONTRIBUTING.md#translate-the-guides)*

---

## Contents

- [Guides](#guides)
- [Ready-made skills](#ready-made-skills)
- [Install all skills in one step](#install-all-skills-in-one-step)
- [Contributing](#contributing)

## Guides

| # | Guide | What you'll learn |
| --- | --- | --- |
| 1 | [What is Claude Code?](guides/01-what-is-claude-code.md) | Claude vs. Claude Code, and what non-coders can do with it |
| 2 | [Installing plugins](guides/02-installing-plugins.md) | Finding, installing and removing plugins safely |
| 3 | [What is MCP? Cleaning up unused servers](guides/03-what-is-mcp.md) | Listing and removing MCP servers |
| 4 | [Saving tokens](guides/04-saving-tokens.md) | Effort levels, UltraCode, and making your usage limit last |
| 5 | [Security: check your settings](guides/05-security.md) | The risk of "free Claude" proxy setups |
| 6 | [What is a skill and how do I write one?](guides/06-writing-skills.md) | Writing your own skill without code |
| 7 | [Glossary](guides/07-glossary.md) | Token, MCP, prompt, repo… in plain English |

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

## Install all skills in one step

Inside Claude Code, type:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

Only use the Claude app (claude.ai)? You can upload skills there too — see [the skills guide](guides/06-writing-skills.md).

## Contributing

This project grows through its community, and **you don't need to know how to code.** Fix a typo, add a glossary term, share a skill that works for you, add your country's paperwork template, or translate the guides into your language.

- How to contribute (even straight from your browser): [CONTRIBUTING.md](CONTRIBUTING.md)
- Easy tasks to start with: [TASKS.md](TASKS.md)
- Share one way you use Claude (5 minutes): [USE-CASES.md](USE-CASES.md)

## License

[MIT](LICENSE). Use it, share it, change it.

This is an independent community project and is not affiliated with Anthropic.
