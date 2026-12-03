# Security: check your settings

**In short:** Some "use Claude Code for free" setups that circulate online quietly route Claude Code through a **third-party server**. Then everything you type, and every file Claude reads for you, passes through that server — and often you're not even talking to Claude, but to a different model.

## Warning signs

- The model list in Claude Code shows models you don't recognise (names with "uncensored" or "free", for example) instead of Claude models.
- Some features fail with odd errors ("model not found").
- Someone told you to "copy this settings file to get it for free".

## Check in two minutes

Your settings file is at:

- Windows: `C:\Users\YOUR_NAME\.claude\settings.json`
- macOS / Linux: `~/.claude/settings.json`

Open it with a text editor and look at the `"env"` section. Be careful if you see:

| Setting | What it means |
| --- | --- |
| `ANTHROPIC_BASE_URL` | Where your traffic goes. If it's not an Anthropic address, your traffic goes to another server |
| `ANTHROPIC_AUTH_TOKEN` | The access key for that server |
| `ANTHROPIC_DEFAULT_..._MODEL` | Other models substituted for Claude's |

Your employer may set these on purpose (for example, a company gateway). But if neither you nor your employer did, they shouldn't be there.

## Cleaning up

1. Make a copy of the file first (e.g. `settings.json.bak`).
2. Delete those lines. Watch the commas: the file must stay valid JSON.
3. Also remove unfamiliar models from `"model"` and `"modelPicker"`, if present.
4. Restart Claude Code and sign in with your own account.
5. If you have an account with that service, revoke the key there.
6. Delete the backup when you're done — it contains the key.

Not sure? Ask Claude Code: "Check my settings.json — is anything routing my traffic to a third party?"

## General rules

- Install Claude Code only from the [official source](https://code.claude.com/docs).
- Never share your API keys or settings file.
- Don't trust settings files that promise a "free subscription". Genuine free programs (such as the one for open-source maintainers) are applied for on Anthropic's own website.

---

← Previous: [Saving tokens](04-saving-tokens.md) · [All guides](../README.md#new-to-claude-beginner-guides) · Next: [What is a skill, and how do I write a great one?](06-writing-skills.md) →
