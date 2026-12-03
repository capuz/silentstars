---
repo: "DaizeDong/buy-me-a-car"
name: "buy-me-a-car"
description: "Sixteen skills for US car research, verified OTD calculations, constrained dealer drafts, durable inbox imports and evidence-backed dossiers."
readmeQualityOk: true
url: "https://github.com/DaizeDong/buy-me-a-car"
homepage: "https://daizedong.github.io/projects/"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["ai-agent", "automotive", "car-buying", "carfax", "claude-code", "claude-plugin", "claude-skill", "used-car", "agent", "ai"]
stars: 14
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-12T01:22:00Z"
lastCommitAt: "2026-12-03T02:06:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 49
maintainers: ["DaizeDong", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/196fbd3a7e8275463cbb861631c67beb34a2a0472d116cbf9b959feee33d7133/DaizeDong/buy-me-a-car"
---

# buy-me-a-car

**English** | [简体中文](https://github.com/DaizeDong/buy-me-a-car/blob/HEAD/README_CN.md)

Research and close a US car purchase with an agent: requirements, inventory, comparable out-the-door
costs, dealer replies, document review and close-day checks.

## What It Is

An agent skill package. The [orchestrator](https://github.com/DaizeDong/buy-me-a-car/blob/HEAD/skills/orchestrator/SKILL.md) (`buy-me-a-car`) runs a
buying cycle and delivers a private comparison and buyer research HTML/PDF after the first research
pass, before any written quote exists. Fifteen narrow helpers under [skills/](https://github.com/DaizeDong/buy-me-a-car/blob/HEAD/skills/) answer one job
each (OTD math, state fees, CARFAX review, CPO checks, lease versus cash, trade-in, payment, insurance,
inspection booking, dealer replies, inbox triage, dossiers, close day); each SKILL.md states its own
triggers. Why it behaves as it does (whole-cost comparison, the private ceiling, traceable evidence,
authorization before any outward action) is in [PHILOSOPHY.md](https://github.com/DaizeDong/buy-me-a-car/blob/HEAD/PHILOSOPHY.md).
