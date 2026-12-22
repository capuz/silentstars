---
repo: "Digithought/teamos"
name: "teamos"
description: "Cycle based AI team"
readmeQualityOk: true
url: "https://github.com/Digithought/teamos"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [69]
stars: 6
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-25T02:38:28Z"
lastCommitAt: "2026-12-22T20:20:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 67
undervaluedScore: 56
maintainers: ["n8allan"]
openGraphImageUrl: "https://opengraph.githubassets.com/60ad7d1593c2da2f57d6a5c8156a4ee451edd72b09e45eae984f414638656d9c/Digithought/teamos"
---

# TeamOS

TeamOS is a virtual workplace system that orchestrates AI and human team members through structured work cycles. Each AI member gets a small *cycle* at a time to perform a unit of work, respond to messages, advance projects, and collaborate with other members.

TeamOS lives as its own repository and integrates into any project, giving every repo the same team orchestration without duplicating code. It can run locally against a git repo or be deployed to the cloud (Fly.io) with S3 storage.

## How It Works

Team members are defined in a `team/` workspace directory within the host project. Each member has a profile, current state, todo list, schedule, and inbox. A runner script processes members through fair-scheduled, priority-weighted cycles, invoking an AI agent (Claude, Cursor, Augment) for each.

The runner provides full context — organization docs, news, projects, and the member's own files — then syncs after each member completes. A clerk agent runs after each pass for cleanup (archiving old news, removing stale schedule items, etc.).
