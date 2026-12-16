---
repo: "yohasebe/tmux-ccm"
name: "tmux-ccm"
description: "An attention manager for parallel Claude Code sessions — tmux plugin with live state detection, dashboard, and cross-project messaging."
readmeQualityOk: true
url: "https://github.com/yohasebe/tmux-ccm"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["ai", "claude", "claude-code", "developer-tools", "session-manager", "terminal", "tmux", "tmux-plugin", "tui", "attention-management"]
stars: 18
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-22T02:52:31Z"
lastCommitAt: "2026-12-16T02:02:52Z"
lastReleaseAt: "2026-08-05T13:54:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["yohasebe", "derekhh", "Narong-Kanthanu"]
openGraphImageUrl: "https://opengraph.githubassets.com/c90851aaccf5cead678307abbe6f0cde4c8d835d1966f7f6f1e83a7b4b7b9c96/yohasebe/tmux-ccm"
---

ccm is a tmux plugin for developers who run [Claude Code](https://docs.anthropic.com/en/docs/claude-code) across several projects at once. Each Claude session becomes a tagged tmux window with live state detection — so you stop tabbing through windows trying to remember which is mid-response, which is waiting for your approval, and which is idle.

It's effectively an **attention manager**: every project gets a state (BUSY / IDLE / waiting for permission), the dashboard sorts them by urgency, and one keystroke takes you to whichever needs you next.

A popup dashboard shows every project's state (busy / idle / waiting for permission) and git branch at a glance, and listening ports in its tree view. Snapshots restore project windows after a tmux restart. Desktop notifications surface only the projects that need attention.

ccm's value scales with parallelism: useful with 2–3 projects, daily infrastructure with 4+. Best fit for Max-tier users running agents across multiple projects in parallel.
