---
repo: "BeMySlaveDarlin/aacpanel"
name: "aacpanel"
description: "A self-hosted control panel for one Linux host and its Claude Code, Codex and Gemini sessions: letters, contour plugins (GitHub, GitLab, YouGile), accounts, tasks, code review, containers, terminals and alerts — from a phone and a desk."
readmeQualityOk: true
url: "https://github.com/BeMySlaveDarlin/aacpanel"
homepage: "https://aacpanel.bemyslavedarlin.ru/"
language: "Go"
languages: ["Go"]
languagePcts: [64]
topics: ["claude-code", "docker", "golang", "homelab", "postgresql", "preact", "pwa", "self-hosted", "tmux", "ai-agents"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-09-11T16:02:50Z"
lastCommitAt: "2026-12-26T20:11:24Z"
lastReleaseAt: "2026-11-06T09:26:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 55
maintainers: ["BeMySlaveDarlin"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf53a36492209b219bf392569892a59862e8ce5f5e109f8c9b905217b7e7ce62/BeMySlaveDarlin/aacpanel"
---

# aacpanel

A control panel for one machine and the [Claude Code](https://claude.com/claude-code),
Codex and Gemini (`agy`) sessions on it — from a phone and from a monitor.

Not a dashboard: the panel does not only show containers, load and live
sessions, it **runs** them — brings containers up and down, opens and closes
sessions, coordinates them with letters, requests, briefs and contour plugins,
writes messages into them, answers the model's questions, sends files and slash
commands.

One Go binary in a container, the front end embedded with `embed`, no npm in
the project.

- [What it does](#what-it-does)
- [How it works](#how-it-works)
- [Sign-in](#sign-in)
- [What the machine needs](#what-the-machine-needs)
- [Stack](#stack)
- [The tree](#the-tree)
- [Next](#next)
