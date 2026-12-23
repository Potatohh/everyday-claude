# Privacy: what to share with Claude, and what not to

**In short:** Claude is most useful when it sees your real documents: the contract, the letter, the CV. That's fine. Just remove the few things nobody needs to see (passwords, card numbers, ID numbers), and know which settings control what happens to your chats.

## Never paste these

No skill or task needs them, so there's never a reason to share them:

| Don't share | Why |
| --- | --- |
| Passwords, PINs, one-time codes | Nothing Claude does for you needs them |
| Full card or bank account numbers | Not needed even for a refund letter: "card ending 1234" is enough |
| National ID, passport or social security numbers | Write `[ID NUMBER]` and fill it in yourself at the end |
| Logins and API keys | If you pasted one by accident, change it |

## Remove what isn't needed: use placeholders

Keep the facts Claude needs (dates, amounts, what happened) and swap out the rest:

> ~~Ahmet Yılmaz, TC 12345678901, Atatürk Cad. No:5, Kadıköy~~
> **[MY NAME], [ID NUMBER], [MY ADDRESS]**

Claude writes the letter with the placeholders, and you fill them in before sending. The skills in this project are built for this: they are told not to invent personal details and to show you what to fill in. In our tests they still sometimes added a small detail you didn't give (for example where you live), so read every line before you send it.

**Photos and scans:** Before uploading a photo of a document, crop out or cover ID numbers, barcodes and signatures you don't need.

**Other people's information:** Meeting notes, group chats and medical reports often include other people. Share only what the task needs, and use first names or initials.

## Settings worth knowing (Claude app: Free, Pro, Max)

| Setting | What it does | Where |
| --- | --- | --- |
| **Model Improvement** | When on, your chats may be used to improve future Claude models (kept de-identified for up to 5 years). Turn it off if you prefer they aren't. | [Privacy settings](https://claude.ai/settings/data-privacy-controls) |
| **Incognito chat** | These chats aren't used to improve Claude, even if Model Improvement is on. Good for sensitive one-off questions. They don't appear in your history, but they aren't erased at once: they are usually kept for 30 days, and sometimes longer. On a work or school account (Team, Enterprise), your organisation's admins (Owners) can see them in data exports. | On the web: start a new chat (not inside a project) and click the ghost icon at the top right ([official help](https://support.claude.com/en/articles/12260368-use-incognito-chats)). We haven't checked the phone app |
| **Deleting a chat** | Removed from your history right away, and from Anthropic's systems within 30 days. | The chat's menu |

Two things people don't expect:

- **Thumbs up / thumbs down sends the whole conversation** as feedback, and it's kept for up to 5 years. Don't rate a chat that contains something sensitive.
- **Work accounts (Team, Enterprise) work differently:** your organisation's agreement and admins decide. Follow your employer's rules about what you may share.

Details change over time. The official source is [Anthropic's privacy center](https://privacy.claude.com).

## In Claude Code: you choose what it can see

Claude Code can read files in the folder you open it in.

- **Open it in a project folder**, not your whole Documents or Desktop folder.
- **Keep passwords and key files out** of that folder.
- **Connectors** (Gmail, Drive…) let Claude read those accounts while connected. Only connect what you use, and remove the ones you don't. See [What is MCP?](03-what-is-mcp.md).

## Quick checklist before you paste

1. Is there a password, card number or ID number in it? → Remove it.
2. Does Claude need the real names and addresses? → Usually not. Use placeholders.
3. Is it about someone else? → Share only what the task needs.
4. Is it very sensitive? → Use an incognito chat, and don't rate it.

*Last checked against Anthropic's privacy center: 3 December 2026. Incognito chats: official help page, 23 December 2026.*

---

← Previous: [Using these skills in the Claude app (no Claude Code needed)](08-skills-in-the-claude-app.md) · [All guides](../README.md#new-to-claude-beginner-guides) · Next: [Summarise a long PDF or document](10-summarise-a-pdf.md) →
