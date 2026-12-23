# Installing plugins

**In short:** A plugin is a ready-made package that adds skills, commands or tools to Claude Code. Think of it like installing an app on your phone.

## Where do plugins come from?

Plugins are listed in catalogs called **marketplaces**:

- **Official:** Anthropic's own marketplace (`claude-plugins-official`), built into Claude Code.
- **Community:** Any GitHub repository can publish its own marketplace. This one does.

## Two ways to install

### 1. Inside Claude Code (easiest)

**Using the Claude desktop app?** The `/plugin` menu below is for the terminal version. In the **Code** tab, click **+** next to the message box and choose **Add plugins**, or **Plugins → Browse plugins** (or **Manage plugins**, also to remove one). This shows plugins from marketplaces you already have. We haven't found an official way to add a new marketplace there, so for this project's skills upload the ZIP files instead ([guide 8](08-skills-in-the-claude-app.md)).

**In the terminal version**, type:

```
/plugin
```

A menu opens where you can browse marketplaces and install or remove plugins.

To install a specific plugin, add its marketplace once, then install the plugin by name (`plugin-name@marketplace-name`). For example, this project's own plugin, which adds skills for letters, emails and paperwork:

```
/plugin marketplace add Potatohh/everyday-claude
/plugin install everyday-skills@everyday-skills
```

The official marketplace is already added, so for its plugins you only need the second line: `/plugin install PLUGIN_NAME@claude-plugins-official` (replace `PLUGIN_NAME` with the plugin's real name). Every plugin installs the same way.

### 2. From a terminal

A **terminal** is a window where you type commands instead of clicking.

1. **Open a terminal.** Windows: press `Win + X` and choose **Windows PowerShell** or **Terminal**. Mac: press `Cmd + Space`, type `Terminal` and press Enter. Linux: look for "Terminal" in your applications.
2. **Install Claude Code for the terminal** if you haven't yet. It's a separate install: the desktop app doesn't add the `claude` command, and like the desktop version it isn't included in the free plan. Follow the official [terminal guide for beginners](https://code.claude.com/docs/en/terminal-guide). Then open a new terminal window. If you see "command not found" or "not recognized", the same guide has a troubleshooting part.

Only paste commands from a source you trust. If you don't know what a command does, ask first.

The same actions then work with the `claude plugin` command:

```
claude plugin marketplace add Potatohh/everyday-claude
claude plugin install everyday-skills@everyday-skills
claude plugin list
```

The last line shows which plugins you have installed.

## Which plugins should I install?

**Fewer, better ones.** Every plugin introduces itself to Claude at the start of each session, which costs a few tokens. Installing several plugins that do the same thing (for example, more than one "development methodology" pack) wastes tokens and can confuse Claude.

Before installing, ask yourself:

- Will I actually use this?
- Who made it? Is the repo maintained and widely used?
- Is it the original, not a copy? Popular repos often have look-alike copies.

## Removing a plugin

Use the `/plugin` menu inside Claude Code, or in a terminal:

```
claude plugin uninstall PLUGIN_NAME
```

---

← Previous: [What is Claude Code?](01-what-is-claude-code.md) · [All guides](../README.md#new-to-claude-beginner-guides) · Next: [What is MCP? Cleaning up unused servers](03-what-is-mcp.md) →
