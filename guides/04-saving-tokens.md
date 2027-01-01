# Saving tokens

**In short:** Tokens are how Claude measures text. Very roughly, a word is 1–3 tokens. The tokens you use count toward your plan's usage limit.

## What uses the most tokens?

| What | Why | What to do |
| --- | --- | --- |
| Very long conversations | Claude re-reads the whole conversation with every message | Start a new session when you change topic |
| Reading big files | The bigger the file, the more tokens it uses | Share only the pages you need. In Claude Code, you can also ask Claude to read only the section you need |
| High effort level | Claude thinks longer before answering | Keep it low for simple tasks |
| UltraCode mode | Splits work across many helper agents running at once | Turn it on only for big jobs |
| Lots of plugins and MCP servers | Each introduces itself every session | Remove the ones you don't use |

## Effort level

In Claude Code, `/effort` sets how deeply Claude thinks. A low level is enough for simple questions and short tasks; raise it for hard problems.

## What is UltraCode?

UltraCode plans big tasks and **hands them to several helper agents working in parallel** — for example, splitting a request into "understand → change → check", with several agents at each stage.

- **It uses more tokens**, because each agent uses its own.
- Despite the name, it has nothing to do with the Claude Ultra plan.
- Turn on: `/effort ultracode` · Turn off: `/effort ultracode off`
- If you're not writing code, you usually don't need it.

More detail: [official docs](https://code.claude.com/docs/en/workflows)

---

← Previous: [What is MCP? Cleaning up unused servers](03-what-is-mcp.md) · [All guides](../README.md#new-to-claude-beginner-guides) · Next: [Security: check your settings](05-security.md) →
