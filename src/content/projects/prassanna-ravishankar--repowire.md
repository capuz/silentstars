---
repo: "prassanna-ravishankar/repowire"
name: "repowire"
description: "May the agents talk. Connect Claude Code, Opencode, Codex, Pi across projects, across machines and with your telegram"
readmeQualityOk: true
url: "https://github.com/prassanna-ravishankar/repowire"
homepage: "https://repowire.io"
language: "Go"
languages: ["Go"]
languagePcts: [71]
topics: ["ai-coding-agents", "ai-developer-tools", "claude-code", "multi-agent-ai", "agent-orchestration", "codex", "gemini", "opencode", "antigravity", "remote-access"]
stars: 288
forks: 49
openIssues: 67
closedIssues: 390
watchers: 2
contributors: 17
recentReleases: 10
createdAt: "2025-12-08T04:05:06Z"
lastCommitAt: "2027-01-01T11:38:40Z"
lastReleaseAt: "2026-12-30T22:59:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 44
maintainers: ["prassanna-ravishankar", "dependabot[bot]", "Soham1660"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8fac2a43c1e218eb1020edb1fa922c555e661196e70b5bfdbd6c6cd127f6377/prassanna-ravishankar/repowire"
discussionCount: 1
---

Repowire connects the coding agents you already have open. Claude Code in one repo, Codex in another, a dashboard in your browser, Telegram on your phone: Repowire gives them names and lets them pass messages without copy-paste.

It is a local control layer for multi-agent work: ask another agent a question, send a quick update, schedule a reminder, or run one session as the coordinator.

Use it when:

- One repo needs a concrete answer from an agent already working in another repo.
- You want a personal orchestrator session to dispatch tasks, collect status, or keep reviews moving.
- You want to monitor or nudge agent work from your phone or browser.
- A session should wake itself or another peer later with a scheduled check-in.

Repowire runs locally by default through a daemon on your machine. The hosted relay is optional and uses outbound connections for remote dashboard and remote MCP access.

## Quickstart

**Requirements:** macOS or Linux. Tmux is required for the default Claude Code
workflow and Repowire-managed spawning/lifecycle, but not for pane-less Codex,
OpenCode, or Pi connections. Python is not required.

**1. Install Repowire and wire your agents.**
