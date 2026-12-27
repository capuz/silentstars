---
repo: "DresdenGman/EPSILON-trading-simulator"
name: "EPSILON-trading-simulator"
description: "Open-source quantitative decision lab: test market assumptions, preserve negative results, and reproduce evidence."
readmeQualityOk: true
url: "https://github.com/DresdenGman/EPSILON-trading-simulator"
homepage: "https://epsilonfield.space"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [67, 30]
topics: ["fastapi", "fintech", "nextjs", "python", "typescript", "open-source", "backtesting", "decision-science", "quantitative-research", "reproducible-research"]
stars: 295
forks: 35
openIssues: 21
closedIssues: 23
watchers: 19
contributors: 24
recentReleases: 0
createdAt: "2025-12-09T04:40:02Z"
lastCommitAt: "2026-12-27T07:48:29Z"
lastReleaseAt: "2026-08-31T04:57:51Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 87
undervaluedScore: 36
maintainers: ["DresdenGman", "github-actions[bot]", "zhll6502-glitch"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1112772354/ebdea142-da2b-40fe-915d-db1f9f02f8fb"
discussionCount: 3
---

An open evidence protocol that finds the distance at which a trading claim breaks, and keeps the result verifiable.</p>

A backtest answers *"what return did this strategy make?"* EPSILON asks a harder question: **which assumptions does that conclusion depend on, and how far can each one move before the claim fails?** You state a claim, fix the rule that would reject it *before* any computation, run it through a field of perturbations, and measure **ε\***, the breaking distance on every axis. The result is a content-addressed evidence artifact that any browser can re-verify, fork, sign, prosecute or take to court.

## 30 seconds: how far can the assumptions move before the claim breaks?

```bash
git clone https://github.com/DresdenGman/EPSILON-protocol.git && cd EPSILON-protocol
node packages/core/bin/epsilon.ts quickstart
```

Node 22 or newer, no install, no data, no account. On the deterministic synthetic market it tests one claim (*a 20-day moving-average filter on SPY and QQQ stays profitable after realistic costs*) and searches each assumption for **ε\***, the smallest change that breaks the pre-committed rule:
