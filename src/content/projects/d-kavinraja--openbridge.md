---
repo: "d-kavinraja/openbridge"
name: "openbridge"
description: "Openbridge - Run OpenCode models in Claude Code directly (including free models) and connected providers via a zero-config local gateway. Features automatic protocol translation, resilient silent failover routing without breaking the TUI, and strict per-session model isolation across terminals. Join Discord: https://discord.gg/JUuqgZZWH"
readmeQualityOk: true
url: "https://github.com/d-kavinraja/openbridge"
homepage: "https://d-kavinraja.github.io/openbridge/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["claude", "claude-code", "free", "free-tier", "llm-proxy", "openbridge", "opencode", "local-gateway", "multi-model"]
stars: 71
forks: 21
openIssues: 37
closedIssues: 40
watchers: 0
contributors: 20
recentReleases: 3
createdAt: "2026-12-15T17:24:22Z"
lastCommitAt: "2026-12-19T16:49:33Z"
lastReleaseAt: "2026-12-19T04:45:34Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 40
maintainers: ["d-kavinraja", "github-actions[bot]", "Krish260653"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1498124615/65e2e383-6cbc-401f-80db-35e6284072a8"
discussionCount: 1
---

**Your OpenCode models. Inside Claude Code.**

Zero config. Zero runtime dependencies. Zero keys to paste.

[Website](https://d-kavinraja.github.io/openbridge/) · [Installation](https://github.com/d-kavinraja/openbridge/blob/HEAD/docs/installation.md) · [Architecture](https://github.com/d-kavinraja/openbridge/blob/HEAD/docs/architecture.md) · [Troubleshooting](https://github.com/d-kavinraja/openbridge/blob/HEAD/docs/troubleshooting.md) · [Contributing](https://github.com/d-kavinraja/openbridge/blob/HEAD/CONTRIBUTING.md) · [Security](https://github.com/d-kavinraja/openbridge/blob/HEAD/SECURITY.md)

---

OpenBridge starts a small local proxy, points Claude Code at it, and tears it down
when Claude Code exits. Every provider you already connected in **OpenCode** —
including the free OpenCode Zen tier — shows up in `/model`, and each session
remembers its own pick.

There is no account, no key to paste, no second config file, and no daemon left
behind. It reads the setup you already have.

## Quick start

Requires **Node.js 20+** (22.5+ recommended for offline `opencode.db` SQLite credential discovery), an OpenCode CLI that is signed in, and the Claude Code CLI.
