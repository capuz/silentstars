---
repo: "clemens33/ae"
name: "ae"
description: "Run Claude Code, Codex, OpenCode and other AI coding agents side by side in tmux as one fleet: they message each other by name, flag when they need you, and resume after a reboot."
readmeQualityOk: true
url: "https://github.com/clemens33/ae"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["agentic-engineering", "ai-agents", "ai-coding", "claude-code", "cli", "codex", "multi-agent", "opencode", "terminal", "tmux"]
stars: 6
forks: 1
openIssues: 88
closedIssues: 278
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-02-14T20:32:45Z"
lastCommitAt: "2026-12-05T19:40:50Z"
lastReleaseAt: "2026-09-07T06:05:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 74
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/f5f4c6acb7a1468d8eaeca27a25890e325cd37ea14f7ffbf3b855a193be79933/clemens33/ae"
---

# ae — agentic engineering

**A fleet of AI coding agents in tmux that work as a team and tell you when they need you.**

**North star:** spend your attention on building something valuable and organising the work, not on picking models, watching quota, managing subscriptions or handling git, CI and deployment.
ae is meant to work with any harness and model provider, and to keep the work context across a switch; you keep intent, steering, priorities, product choices and review.
Further out: work beyond software, topics shared across people and machines, remote compute. A direction, not a promise ([vision](https://github.com/clemens33/ae/blob/HEAD/VISION.md#north-star)).

## What ae is

A thin coordination layer over [tmux](https://github.com/tmux/tmux) for several agent CLIs side by side: each agent knows its name and who else is there, reaches the others by name and says when it needs you. It is one Rust binary from a checksum-verified bundle; session state lives in `~/.ae/`, not in your repo.
