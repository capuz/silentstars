---
repo: "olegpustovit/agentpack"
name: "agentpack"
description: "Pin skills and plugins for coding agents with a project manifest and lockfile."
readmeQualityOk: true
url: "https://github.com/olegpustovit/agentpack"
homepage: "https://olegpustovit.github.io/agentpack"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [69, 24]
topics: ["agents", "ai", "cli", "devtools", "llm", "rust"]
stars: 18
forks: 0
openIssues: 16
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-03-14T19:30:00Z"
lastCommitAt: "2026-12-10T15:56:34Z"
lastReleaseAt: "2026-06-28T19:07:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 44
maintainers: ["olegpustovit"]
openGraphImageUrl: "https://opengraph.githubassets.com/726379de6fd846176465154035f09fa0d359ebeed1cc577d62112686bd660dd4/olegpustovit/agentpack"
discussionCount: 0
---

Pin skills, plugins, and MCP servers for your coding agents. Agentpack stages the same packages for your team from `pack.lock`. Its gateway lets you manage projects and run agent sessions across your machines.

## Install

### macOS app

[Download Agentpack for macOS](https://github.com/olegpustovit/agentpack/releases/download/v0.14.6/agentpack_0.14.6_darwin_universal.dmg). The universal DMG supports Apple silicon and Intel Macs running macOS 13 or later. Drag **Agentpack** into **Applications**, open it, and click **Start Gateway**.

### Command line

**macOS and Linux**

```sh
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/olegpustovit/agentpack/releases/latest/download/agentpack-installer.sh | sh
```

**Windows PowerShell**

```powershell
irm https://github.com/olegpustovit/agentpack/releases/latest/download/agentpack-installer.ps1 | iex
```

**macOS Homebrew**

```sh
brew install --cask olegpustovit/tap/agentpack
```
