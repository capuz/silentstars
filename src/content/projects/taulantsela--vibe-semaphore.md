---
repo: "TaulantSela/vibe-semaphore"
name: "vibe-semaphore"
description: "🔴🟠🟢 System tray traffic light for your coding agents (Claude Code, Codex) — see at a glance if an agent needs your input, is working, or finished. macOS/Windows/Linux."
readmeQualityOk: true
url: "https://github.com/TaulantSela/vibe-semaphore"
homepage: "https://vibe-semaphore.taulantsela.com"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [52, 37]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-07-08T12:47:58Z"
lastCommitAt: "2026-12-25T10:51:06Z"
lastReleaseAt: "2026-12-24T11:43:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 49
maintainers: ["TaulantSela"]
openGraphImageUrl: "https://opengraph.githubassets.com/a249507f60f98f50d0d32dcbad32325c99ce668489126586d473e557e55dd8c4/TaulantSela/vibe-semaphore"
---

# 🔴🟠🟢 Vibe Semaphore

A traffic light for your coding agents in your system tray / menu bar —
visible from **any** window, on macOS, Windows, and Linux. It works with
[Claude Code](https://claude.com/claude-code) and [Codex](#codex), and with
sessions on [machines you reach over ssh](#remote-machines-over-ssh).

*Vibe Semaphore was called claude-semaphore until version 0.5.0. See
[Moving from claude-semaphore](#moving-from-claude-semaphore).*

**▶ [See the live demo →](https://vibe-semaphore.taulantsela.com/#demo)** — watch
the tray states animate (red beats like a heart, orange breathes).

Ever give an agent a task, switch to another window, and come back hoping
it's done — only to find it's been sitting there waiting for your permission?
Vibe Semaphore tells you at a glance:

| Light | Meaning |
|-------|---------|
| 🔴 | An agent is **waiting for your input** — a permission prompt or question is open |
| 🟢 | **Task finished** — come back and collect (stays green for 10 minutes) |
| 🟠 | An agent is **working** |
| ⚪️ | Nothing running, or no sessions open |
