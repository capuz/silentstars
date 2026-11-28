---
repo: "itsmylife44/cliproxyapi-dashboard"
name: "cliproxyapi-dashboard"
description: "Web management dashboard for CLIProxyAPI — config sync, OAuth providers, monitoring, and more"
readmeQualityOk: true
url: "https://github.com/itsmylife44/cliproxyapi-dashboard"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["ai-tools", "claude-code", "cliproxyapi", "dashboard", "nextjs", "opencode", "self-hosted", "typescript"]
stars: 287
forks: 63
openIssues: 2
closedIssues: 85
watchers: 0
contributors: 23
recentReleases: 0
createdAt: "2026-02-06T17:16:38Z"
lastCommitAt: "2026-11-28T12:09:21Z"
lastReleaseAt: "2026-02-15T21:56:56Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 34
maintainers: ["itsmylife44", "github-actions[bot]", "JhonSteve"]
openGraphImageUrl: "https://opengraph.githubassets.com/1554ad5184e2e4f4b4a538cbf1c66a908c288878fbf4deac069541b7f56ca1d7/itsmylife44/cliproxyapi-dashboard"
---

English | <a href="README.zh-CN.md">简体中文</a> | <a href="README.tr.md">Türkçe</a>

---

  We have a Discord server — installation help, release announcements, and community chat.<br>

---

## What is this?

[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) wraps OAuth-based CLI tools (Claude Code, Codex, Antigravity, Kimi, xAI, Devin and more; Gemini CLI, GitHub Copilot, Kiro and Cursor through CLIProxyAPI plugins) into **OpenAI-compatible APIs**. This dashboard gives you a web UI to manage everything — providers, API keys, configs, logs, and updates — without touching YAML files.

## Quick Start

> **Local use (macOS/Windows/Linux)**: Only Docker Desktop required.

```bash
git clone https://github.com/itsmylife44/cliproxyapi-dashboard.git
cd cliproxyapi-dashboard
./setup-local.sh          # macOS/Linux
# .\setup-local.ps1       # Windows
```

The local setup scripts start Docker Compose with a local dashboard build (`--build`) so your current source changes are used.

Open **http://localhost:3000** → create admin account → done.
