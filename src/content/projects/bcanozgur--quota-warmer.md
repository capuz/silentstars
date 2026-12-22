---
repo: "bcanozgur/quota-warmer"
name: "quota-warmer"
description: "macOS menu bar app that tracks your Claude Code and Codex quotas, and can auto-start each new 5-hour window the moment it opens."
readmeQualityOk: true
url: "https://github.com/bcanozgur/quota-warmer"
language: "Swift"
languages: ["Swift"]
languagePcts: [97]
stars: 11
forks: 2
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-05-14T09:00:12Z"
lastCommitAt: "2026-12-22T20:21:23Z"
lastReleaseAt: "2026-10-29T23:18:51Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 71
undervaluedScore: 54
maintainers: ["bcanozgur", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d4d4cda727326d1efa4e91b84bbcef5246568b72fc14cd35fafe48bb5773617/bcanozgur/quota-warmer"
---

# QuotaWarmer

QuotaWarmer is a compact macOS menu bar app that manages your Claude Code, Codex CLI, and Google Antigravity capacity — it keeps your own rolling quota windows in view and, when you ask it to, ready to use the moment they reset.

By default it only **monitors**: it watches live quota snapshots and shows each provider's window directly in the menu bar. Switch a tool to **Auto-warm** and it will also send a single minimal warm-up command through your own logged-in CLI or local Antigravity server the instant a fresh 5-hour window opens — then verify the window actually started.
