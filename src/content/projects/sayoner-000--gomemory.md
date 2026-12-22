---
repo: "Sayoner-000/gomemory"
name: "gomemory"
description: "Local memory for coding agents. A single Go binary and MCP server that keeps decisions, bug fixes and project context in SQLite and gives them back in the next session. Works with Claude Code, Codex, OpenCode and Antigravity CLI, and ships hooks, a code index and the HCD change workflow."
readmeQualityOk: true
url: "https://github.com/Sayoner-000/gomemory"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["ai-agents", "claude-code", "cli", "codex", "coding-agent", "developer-tools", "golang", "gomemory", "mcp", "mcp-server"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-03T12:17:15Z"
lastCommitAt: "2026-12-22T12:47:24Z"
lastReleaseAt: "2026-07-11T16:13:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 45
maintainers: ["Sayoner-000"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a5ca843eca318c806aa024b3887c9277aee811253e817e507216860f9f50a29/Sayoner-000/gomemory"
---

---

Coding agents forget everything between sessions: why you chose an
architecture, or how a flaky test finally got fixed. gomemory keeps that
knowledge in a local SQLite database per project and hands it back to the
agent through the [Model Context Protocol](https://modelcontextprotocol.io/)
(MCP).

It is one Go binary. It needs no cloud service or database server, and there is
no API key to manage. The memory store lives in your user data directory, not in
the repository. `mem install` writes the agent configuration (MCP entries, hooks
and skills) into the project and your home directory, and adds `.memory/` and
`mem` to `.gitignore`. If `mem` is not on your PATH, it can copy the binary into
the project. [`INSTALLATION.md`](https://github.com/Sayoner-000/gomemory/blob/HEAD/INSTALLATION.md) describes where each agent's
configuration goes.

The manual, the installation guide and most CLI messages are in Spanish.

## Quick start

Install the binary on Linux or macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/Sayoner-000/gomemory/main/scripts/install.sh | bash
```
