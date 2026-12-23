# Start here: your first 15 minutes

**In short:** First decide whether you need Claude Code at all. Many people don't. If you do, install the Claude desktop app, make a practice folder, and try three safe first tasks.

## 1. Do you need Claude Code?

| You want to… | Use | Plan |
| --- | --- | --- |
| Ask questions, write letters and emails, understand a document you paste or upload | **The Claude app** (claude.ai, desktop or mobile). Add this project's skills with [guide 8](08-skills-in-the-claude-app.md) | Free plan works |
| Work with **files and folders on your computer**: tidy up, rename, summarise many PDFs, clean a spreadsheet, build a small web page | **Claude Code** | Paid plan needed |
| Use the skills in **another AI tool** you already have (Codex, GitHub Copilot, Gemini CLI, Cursor / Grok Build…) | That tool, with [guide 11](11-use-with-other-ai-tools.md) | Depends on the tool |

Not sure? Start with the Claude app. You can add Claude Code later.

## 2. Install Claude Code (the easy way: the desktop app)

You don't need a terminal. The Claude desktop app includes Claude Code.

1. Download the app for your computer from the [official page](https://code.claude.com/docs/en/overview) (choose the **Desktop app** tab): macOS, Windows or Windows ARM. Only download it from Anthropic's own site.
2. Install it, open it and sign in with your Claude account. A **paid subscription** is required for Claude Code.
3. Click the **Code** tab at the top.

## 3. Make a practice folder

Claude Code works inside **one folder** you choose, and can read and change the files in it. Start with a folder that holds nothing important:

1. Create a new folder, for example `Documents\claude-practice` (Windows) or `Documents/claude-practice` (Mac).
2. Copy a few harmless files into it: a couple of PDFs, some photos, a spreadsheet. **Copy, don't move**, so the originals stay safe.
3. In the Code tab, use the folder button under the message box to choose this folder.

Never point it at your whole Documents or Desktop folder. See the [privacy guide](09-privacy.md).

## 4. Choose how much it asks you

Next to the folder button is the **mode** selector. As a beginner, choose:

- **Manual:** Claude asks before every file change or command. You approve each step. Best while you learn.
- **Plan:** Claude only looks and proposes a plan, without changing anything. Good for "what would you do?".

When Claude asks for permission, read what it wants to do. If you don't understand it, ask: "What will this do?"

## 5. Three safe first tasks

Type these in the message box and press Enter:

1. **Look around:** "What files are in this folder? Explain each one in one sentence."
2. **Summarise:** "Summarise each PDF in this folder in 3 bullet points, and save the summaries in a file called summaries.md."
3. **Tidy up:** "Suggest better names for the photos in this folder, based on their dates. Show me the list first, and don't rename anything until I say yes."

Notice the pattern in task 3: **ask for a plan first, then approve.** That one habit prevents most mistakes.

## 6. Add this project's skills

**In the desktop app** (if you followed the steps above): upload the skills you want as ZIP files, step by step in [guide 8](08-skills-in-the-claude-app.md).

**In the terminal version of Claude Code**, type these two lines instead to get all skills at once:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

## Where next?

- [What is Claude Code?](01-what-is-claude-code.md): what else it can do, and three safety rules
- [Privacy](09-privacy.md): what to share and what not to
- [Saving tokens](04-saving-tokens.md): make your usage limit last
- Free official courses: [Claude Academy](https://academy.claude.com/), including *Claude Code 101*
- Stuck? Ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a). No question is too basic.

*Last checked against the official docs: 3 December 2026.*

---

[All guides](../README.md#new-to-claude-beginner-guides) · Next: [What is Claude Code?](01-what-is-claude-code.md) →
