# What is MCP? Cleaning up unused servers

**In short:** MCP (Model Context Protocol) is the "plug" that connects Claude to other programs and services. Gmail, Google Drive, a database or a desktop app can all connect to Claude through an MCP server.

## Do MCP servers cost tokens?

A little. Each MCP server gives Claude a list of the tools it offers. Recent Claude Code versions load a tool's details **only when it's needed**, so one server usually costs very little. But:

- **Broken servers** try to connect every time you start, show errors and slow things down.
- **Unused servers** take up space and make it more likely Claude picks the wrong tool.

## See which servers you have

In a terminal ([how to open one, and what to install first](02-installing-plugins.md#2-from-a-terminal)):

```
claude mcp list
```

Each server shows its status:

- `✔ Connected` → working
- `✘ Failed to connect` → broken, probably safe to remove

## Remove a server

```
claude mcp remove SERVER_NAME
```

Don't worry: you can add a server back any time with `claude mcp add`.

## App connectors are separate

Services you connect in the Claude desktop app or on claude.ai, like Gmail or Google Drive, may not appear in `claude mcp list`. Manage them in the app's settings, under connectors.

---

← Previous: [Installing plugins](02-installing-plugins.md) · [All guides](../README.md#new-to-claude-beginner-guides) · Next: [Saving tokens](04-saving-tokens.md) →
