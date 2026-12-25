---
repo: "wimo-dev/turno"
name: "turno"
description: "A browser your agents use with your accounts. It stays light on your machine, and the model never sees your passwords."
readmeQualityOk: true
url: "https://github.com/wimo-dev/turno"
homepage: "https://turno.wimo.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [75]
topics: ["ai-agents", "claude-code", "cli", "codex", "coding-agents", "copilot-cli", "cursor", "developer-tools", "mcp", "mcp-gateway"]
stars: 18
forks: 2
openIssues: 67
closedIssues: 36
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T15:10:25Z"
lastCommitAt: "2026-12-25T03:55:56Z"
lastReleaseAt: "2026-11-19T14:17:06Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 86
undervaluedScore: 47
maintainers: ["william-monroy", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460181598/7c07e84a-f6e1-4ed4-917b-105baad4a925"
discussionCount: 1
---

> **This repository holds two tools.** This page is about **turno browser**.
> **turno CLI** (an account per project folder and one MCP gateway for your coding agents) has
> its own page: [packages/turno](https://github.com/wimo-dev/turno/blob/HEAD/packages/turno#readme) ·
> [turno-cli.wimo.dev](https://turno-cli.wimo.dev)

turno browser is an MCP server that lets a coding agent drive the Chrome installed on your
machine (or Brave or Edge), with one persistent profile per identity. You sign in to a site once,
by hand, and the agent works in that same signed-in browser afterwards. It signs in with your
passwords, codes and passkeys without showing them to the model, and the clicks that pay or send
stay with you.

```sh
npm install --global turno-browser
turno-browser init
```

It runs on macOS, Linux and Windows 10 and 11 (x64), and `turno-browser setup` knows Claude Code,
Codex, Cursor, Copilot, Gemini and Antigravity.
