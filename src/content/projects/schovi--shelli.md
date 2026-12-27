---
repo: "schovi/shelli"
name: "shelli"
description: "🐚 Shell Interface - Persistent interactive shell sessions not just for AI agents"
readmeQualityOk: true
url: "https://github.com/schovi/shelli"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-31T20:32:55Z"
lastCommitAt: "2026-12-27T18:23:00Z"
lastReleaseAt: "2026-02-03T23:29:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 34
maintainers: ["schovi"]
openGraphImageUrl: "https://opengraph.githubassets.com/09cf86f840c01da2fd9d5084699e19d462e4d4802f003910c7c6918264d68ec0/schovi/shelli"
---

Enables persistent interactive shell sessions (REPLs, SSH, database CLIs, etc.) that survive across CLI invocations.

## Installation

### Homebrew (macOS/Linux)

```bash
brew install schovi/tap/shelli
```

### Go

```bash
go install github.com/schovi/shelli@latest
```

### From Source

```bash
git clone https://github.com/schovi/shelli
cd shelli
make build
```

## Claude Code Integration

shelli ships as a single **Claude Code plugin**. Installing it gives Claude two things at once:

- **Skills + the `/shelli` command** that teach Claude *when* to use a persistent session (SSH, REPLs, databases, long-running or stateful workflows) and *how* to drive one.
- **The `shelli` MCP server**, which provides the tools Claude actually calls. The plugin bundles it, so there is **no separate MCP setup** to do.

> **Prerequisite:** install the `shelli` binary first (see [Installation](#installation)) and make sure it is on your `PATH`. The MCP server is just `shelli daemon --mcp`, so the plugin can only connect once the binary is found.

### 1. Install the plugin

This repository doubles as a Claude Code plugin marketplace. Run these inside Claude Code:
