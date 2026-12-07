---
repo: "jmix-framework/jmix-agent-toolkit"
name: "jmix-agent-toolkit"
description: "A collection of skills, guidelines and tools designed to help AI coding agents develop applications using the Jmix framework effectively"
readmeQualityOk: true
url: "https://github.com/jmix-framework/jmix-agent-toolkit"
homepage: "https://www.jmix.io"
language: "PowerShell"
languages: ["PowerShell", "Shell"]
languagePcts: [53, 46]
stars: 24
forks: 7
openIssues: 19
closedIssues: 111
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-02-06T13:57:23Z"
lastCommitAt: "2026-12-07T12:28:40Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 58
maintainers: ["github-actions[bot]", "Fedoseew", "knstvk"]
openGraphImageUrl: "https://opengraph.githubassets.com/b85a4e62e5d18cbdf7cfd8b1c4f723efcbe834f1d57981b1475a86300f3afe37/jmix-framework/jmix-agent-toolkit"
---

# Jmix Agent Toolkit

Agent skills, guidelines and tools that teach AI coding agents the Jmix-specific patterns, mandatory rules and best practices for developing applications with the [Jmix framework](https://www.jmix.io/).

The toolkit adds three things to your project:

- **Skills**: instructions and rules for Jmix features such as entities, views and data access. Browse them in [`skills/`](https://github.com/jmix-framework/jmix-agent-toolkit/blob/HEAD/skills).
- **Guidelines**: a short block in `AGENTS.md` that points the agent at the `jmix` skill, the entry point to the others.
- **MCP servers**: connections to IntelliJ IDEA, documentation and a browser, see [MCP Servers](#mcp-servers).

Supported agents: Claude Code and every agent that reads `.agents/skills` and `AGENTS.md`, such as Codex, OpenCode, Junie, Cline, Cursor, GitHub Copilot and Gemini CLI.

Each Jmix major version has its own branch, named `v<major>`. This is the `v3` branch. For a project on another Jmix major, switch to that branch and use its commands.
