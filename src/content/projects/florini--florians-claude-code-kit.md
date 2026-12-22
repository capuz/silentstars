---
repo: "FlorinI/Florians-Claude-Code-Kit"
name: "Florians-Claude-Code-Kit"
description: "Cross-platform Node status line for Claude Code, plus /handover, /handover-check, dialogue, grill-me and an RCA skill - conflict-safe mergeful installer (macOS/Linux/Windows)."
readmeQualityOk: true
url: "https://github.com/FlorinI/Florians-Claude-Code-Kit"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["anthropic", "claude", "claude-code", "cli", "cross-platform", "developer-tools", "nodejs", "status-line", "statusline"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-24T10:28:55Z"
lastCommitAt: "2026-12-22T20:14:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 34
maintainers: ["FlorinI"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f50e0d6bfd9bde43b531a1fcf82dc10b1582f93e5e138d96b7981f9e8ce5035/FlorinI/Florians-Claude-Code-Kit"
discussionCount: 0
---

# Florian's Claude Code Kit

A few **guardrails for [Claude Code](https://claude.com/claude-code)** — a handful of workflow slash
commands and a status line that catch the failures agentic coding hits most: building the wrong thing,
losing the thread between sessions, overspending, fixing the wrong bug. Installed into your
`~/.claude` with a conflict-safe, *mergeful* installer that never clobbers what you already have.

Pure Node, zero dependencies, no PowerShell. Works on macOS, Linux, and Windows. It's not a complete
safety net — just a few well-placed guards for the mistakes that cost the most.

## What you get

Each piece guards against a specific way agentic coding goes wrong:
