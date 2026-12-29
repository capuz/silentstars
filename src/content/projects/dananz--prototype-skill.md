---
repo: "Dananz/prototype-skill"
name: "prototype-skill"
description: "Claude Code skill: build several versions of a UI feature side by side, preview them over Tailscale, pick the best"
readmeQualityOk: true
url: "https://github.com/Dananz/prototype-skill"
homepage: "https://prtype.dev"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [65, 33]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-03T18:00:49Z"
lastCommitAt: "2026-12-29T11:59:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 58
maintainers: ["Dananz", "orthearc", "DananzMolt"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2842f8817681fc3a34608ed1ed4d844fa02d00ca6f04a2760cbc70f64a6687a/Dananz/prototype-skill"
---

# Prototype

**Several live, clickable versions of any UI, built while you watch.**

[Claude Code](#claude-code) &middot; [Codex](#codex) &middot; [Other agents](#other-agents) &middot; [Features](#features)

Ask your agent for a few versions of a UI. Prototype opens one live app, builds clickable
variants while you watch, and checks them against your real product. Review them, leave
comments on the design, and choose which one to build into your codebase.

## Requirements

- Node **22.12+** (or a newer supported LTS) and pnpm or npm.
- Chrome, Chromium or Edge for screenshots; terminal, file editing and image viewing in your agent.
- macOS, Linux or Windows. Optional [Tailscale](https://tailscale.com) makes the link reachable on your phone; otherwise use the local URL.

Subagents and image generation are optional. Sandboxed agents need package installation,
access to the preview server, and write access to `<project>/.prototypes/` and `~/.prototypes/`.
A remote container cannot reach a laptop's `localhost` directly.
