---
repo: "lalalune/hyperliquid-source"
name: "hyperliquid-source"
description: "Independent Hyperliquid reconstruction research: verified binary evidence, pinned source references, and reproducible static analysis."
readmeQualityOk: true
url: "https://github.com/lalalune/hyperliquid-source"
language: "Python"
languages: ["Python"]
languagePcts: [80]
stars: 75
forks: 85
openIssues: 23
closedIssues: 6
watchers: 0
contributors: 69
recentReleases: 0
createdAt: "2026-10-28T10:26:04Z"
lastCommitAt: "2026-12-14T09:41:42Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 36
maintainers: ["lalalune", "sSenkuuu", "4ntonn"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b061a65d97b976ce3bd67453b22dfb43cd627e59e913f5bed467aea8c846d97/lalalune/hyperliquid-source"
---

# Hyperliquid Source

**Estimated overall project progress ≈ 10%** · [How we estimated it](#how-we-estimate-progress) · [Module review](https://github.com/lalalune/hyperliquid-source/blob/HEAD/research/work-items/RE-001-node115-progress-review-2026-12-13/README.md)

We’re reconstructing Linux x86-64 node #115 in open-source Rust. The goal is
a node built from source that can sync, validate and serve chain state in Docker.

The [offline executable](https://github.com/lalalune/hyperliquid-source/blob/HEAD/src/hl-node/) builds. Tests exercise checkpoint restore,
block replay, restart, TCP peer sync on loopback and local HTTP requests.
[Live sync and signing remain disabled](https://github.com/lalalune/hyperliquid-source/blob/HEAD/src/hl-node/src/main.rs). No component
has demonstrated complete code and data identity with the captured node.

[Progress](#progress) · [Target](#target-node-115) · [Source availability](#public-source-and-private-changes) · [Get started](#get-started) · [Task queue](https://github.com/lalalune/hyperliquid-source/blob/HEAD/docs/TASKS.md)
