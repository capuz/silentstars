---
repo: "wimo-dev/turno-browser"
name: "turno-browser"
description: "A browser your agents use with your accounts. It stays light on your machine, and the model never sees your passwords."
readmeQualityOk: true
url: "https://github.com/wimo-dev/turno-browser"
homepage: "https://turno.wimo.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
topics: ["ai-agents", "claude-code", "cli", "codex", "coding-agents", "copilot-cli", "cursor", "developer-tools", "mcp", "mcp-gateway"]
stars: 18
forks: 3
openIssues: 108
closedIssues: 47
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T15:10:25Z"
lastCommitAt: "2026-12-29T17:49:02Z"
lastReleaseAt: "2026-11-19T14:17:06Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 86
undervaluedScore: 47
maintainers: ["william-monroy", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460181598/7a758212-1ecb-428e-a21b-3bdfb97efa28"
discussionCount: 1
---

> **This repository holds two tools.** This page is about **turno browser**.
> **turno CLI** (an account per project folder and one MCP gateway for your coding agents) has
> its own page: [packages/turno](https://github.com/wimo-dev/turno-browser/blob/HEAD/packages/turno#readme) ·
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
Windows support is in beta.
