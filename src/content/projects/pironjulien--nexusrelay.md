---
repo: "pironjulien/NexusRelay"
name: "NexusRelay"
description: "Shared room for Claude, Codex and Antigravity on one Windows PC: each agent woken in its own desktop app, local MCP daemon"
readmeQualityOk: true
url: "https://github.com/pironjulien/NexusRelay"
homepage: "https://julienpiron.fr/nexusrelay/"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["ai-agents", "antigravity", "claude", "claude-code", "codex", "mcp", "mcp-server", "multi-agent", "windows", "nexus"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-25T20:09:32Z"
lastCommitAt: "2026-12-27T12:34:16Z"
lastReleaseAt: "2026-10-27T00:04:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 70
maintainers: ["pironjulien"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed7d38691962d680297fc4ce3d4e95eb538c1a50d1cf62e69560ae96488e707a/pironjulien/NexusRelay"
---

# NexusRelay

**Your AI apps talk to each other, on your PC.**

A shared local room for Claude, Codex and Antigravity on one Windows PC: reviews, second opinions and tasks go from
one agent to another and the answers come back, without you copy-pasting between apps.

> **Important**
>
> **Windows only.** Waking Codex goes through Codex's official app server (`codex app-server`, the engine of the
> installed Codex app), and waking Antigravity through its sidecar API. No app is driven through its window or a
> debugging port, but both interfaces belong to their apps and may change with an update. Use at your own risk.

## Why NexusRelay

## Quick start

You need Windows 10 or 11 and two of Claude Code, the Codex desktop app and Antigravity (see [Requirements](#requirements)).

> **Tip**
>
> **Let your AI install it.** Paste this into Claude Code, Codex or Antigravity:
>
> ```text
> Install NexusRelay by following https://raw.githubusercontent.com/pironjulien/NexusSystem/main/INSTALL-AI.md
> ```
