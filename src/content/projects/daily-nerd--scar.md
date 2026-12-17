---
repo: "Daily-Nerd/Scar"
name: "Scar"
description: "Negative knowledge for coding agents: dead ends, fences, and landmines that fire before the edit."
readmeQualityOk: true
url: "https://github.com/Daily-Nerd/Scar"
homepage: "https://daily-nerd.github.io/Scar/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 8
forks: 1
openIssues: 9
closedIssues: 216
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-10T01:13:22Z"
lastCommitAt: "2026-12-17T23:00:36Z"
lastReleaseAt: "2026-06-30T23:20:12Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 58
maintainers: ["Kibukx", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1264537972/45340311-7efb-4223-9170-00a3caaef919"
fundingLinks: ["GITHUB:https://github.com/Daily-Nerd"]
discussionCount: 0
---

> Git records what your codebase **is**. Nothing records what it **refused to be**.

Scar is a git-native system for capturing, anchoring, and enforcing the *negative knowledge* of a codebase (the dead ends, the load-bearing weirdness, the invisible tripwires) and surfacing it at the exact moment someone, human or AI agent, is about to step on it. Every codebase is a battlefield where the bodies have been removed. Scar puts the markers back.

## How it works

Scars are small YAML+Markdown files in `.scars/`, tracked in git and reviewed in PRs. Each one is **anchored** to code through paths, tree-sitter symbols, diff-scoped patterns or commands, never line numbers. A pre-edit hook injects the relevant scars into an agent's context at the moment of action, and an optional `violation:` regex is a post-edit tripwire that makes compliance measurable. It is advisory by default. Agents and `scar harvest` only write candidates; a human promotes them.

There are three kinds:
