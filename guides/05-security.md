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

**On Windows:** open File Explorer, click the address bar, paste `%USERPROFILE%\.claude` and press Enter. Right-click `settings.json` (it may show as just `settings`), choose **Open with → Notepad**. If you only want to look, close it without saving.

**On a Mac or Linux:** `.claude` is a hidden folder. Open the file with a plain text editor.

Look at the `"env"` section. Be careful if you see:

| Setting | What it means |
| --- | --- |
| `ANTHROPIC_BASE_URL` | Where your traffic goes. If it's not an Anthropic address, your traffic goes to another server |
| `ANTHROPIC_AUTH_TOKEN` | The access key for that server |
| `ANTHROPIC_DEFAULT_..._MODEL` | Other models substituted for Claude's |

Your employer may set these on purpose (for example, a company gateway). But if neither you nor your employer did, they shouldn't be there.

### No file, or nothing in it?

That's a good sign, but **it doesn't prove you're safe**. The same settings can also be in:

- **A project folder:** look for `settings.json` and `settings.local.json` in the `.claude` folder inside the folder you open in Claude Code.
- **Your computer's environment variables** (settings that programs read when they start). See the check below.
- **The desktop app's own settings:** signed in with a Claude account, the Code tab uses Anthropic's address by itself. But the app can also be set up to use another provider ("third-party inference"). If you see that and didn't set it up, ask for help.
- **Your employer's settings**, on a work computer.

**Check the environment variable.** Open a terminal: on Windows press `Win + X` and choose **Windows PowerShell** or **Terminal**; on a Mac press `Cmd + Space`, type `Terminal` and press Enter. You don't need to install anything. Paste the line for your system and press Enter.

Windows:

```powershell
$env:ANTHROPIC_BASE_URL
```

Mac or Linux:

```bash
echo $ANTHROPIC_BASE_URL
```

An empty answer means it isn't set there. `https://api.anthropic.com` is Anthropic's own address.

**Any other address?** On a work computer, ask your IT department; it may be on purpose. Otherwise stop using Claude Code until it's removed:

- **Windows:** search the Start menu for "environment variables", open **Edit environment variables for your account**, and delete `ANTHROPIC_BASE_URL` and `ANTHROPIC_AUTH_TOKEN` if they are there. Then restart the computer and check again.
- **Mac or Linux:** it is usually a line in a hidden file such as `~/.zshrc` or `~/.bashrc`. If you're not sure how to edit it, ask someone you trust.

Need help? Ask in [Discussions → Q&A](https://github.com/Potatohh/everyday-claude/discussions/categories/q-a). It's public, so **never post the file, an address or a key**, and don't give anyone remote access to your computer.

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
