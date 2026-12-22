---
repo: "hypervolve-ai/rsi-compass"
name: "rsi-compass"
description: "Evaluation suite and RSI leaderboard for autonomous research and recursive self-improvement"
readmeQualityOk: true
url: "https://github.com/hypervolve-ai/rsi-compass"
homepage: "https://hypervolve-ai.github.io/rsi-compass/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["ai-agents", "ai-for-science", "benchmark", "harbor", "post-training", "recursive-self-improvement", "rsi"]
stars: 36
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-09T07:34:39Z"
lastCommitAt: "2026-12-22T12:59:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 36
maintainers: ["lucian-gu", "yph22", "Y-PanC"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8b3ec560d4ab3834706839f3ea055c2822944a35e8ee832778fdc60d60105e7/hypervolve-ai/rsi-compass"
---

> **Open, containerized, multi-hour R&D evaluation — from autonomous research to self-improvement and recursive self-improvement.**

______________________________________________________________________

**RSI-Compass** is an open, extensible [Harbor](https://github.com/harbor-framework/harbor)-native
framework and benchmark suite for evaluating autonomous AI research agents across three progressive
tiers: **Research** (R<sub>0</sub> → T), **Self-Improvement** (R<sub>0</sub> → R<sub>1</sub>), and
**Recursive Self-Improvement** (Δ<sub>RSI</sub>). Each task declares its problem definition,
hardware/time budget, submission contract, and independent scoring/audit protocol; callers choose
the research agent and model.

## Tasks

RSI-Compass covers **5 task families × 2 paired tasks (10 tasks total)** spanning both **Target
Model** and **Target Harness** optimization across **AI Systems** and **AI for Science**. Each
family pairs a **Base (`Task B`)** task (evolution source and in-task evaluation) with a
same-family **Near (`Task N`)** task (near-transfer evaluation):
