---
repo: "lalalune/hyperliquid-source"
name: "hyperliquid-source"
description: "Independent Hyperliquid reconstruction research: verified binary evidence, pinned source references, and reproducible static analysis."
readmeQualityOk: true
url: "https://github.com/lalalune/hyperliquid-source"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [76, 23]
stars: 77
forks: 86
openIssues: 23
closedIssues: 6
watchers: 0
contributors: 70
recentReleases: 0
createdAt: "2026-10-28T10:26:04Z"
lastCommitAt: "2026-12-17T11:30:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 36
maintainers: ["lalalune"]
openGraphImageUrl: "https://opengraph.githubassets.com/678deab4a91623e4f6927f939d6dc6a7d7af858ec3ecbf4887a89efc62915f83/lalalune/hyperliquid-source"
---

# Hyperliquid Source

**Estimated overall project progress ≈ 17%** · [How we estimated it](#how-we-estimate-progress) · [Module review](https://github.com/lalalune/hyperliquid-source/blob/HEAD/research/work-items/RE-001-node115-progress-review-2026-12-13/README.md) · [Hourly swarm audit (2026-12-17)](https://github.com/lalalune/hyperliquid-source/blob/HEAD/research/work-items/RE-001-node115-progress-review-2026-12-17/README.md)

We’re reconstructing Linux x86-64 node #115 in open-source Rust. The goal is
a node built from source that can sync, validate and serve chain state in Docker.

The [offline executable](https://github.com/lalalune/hyperliquid-source/blob/HEAD/src/hl-node/) builds. Tests exercise checkpoint restore,
block replay, restart, TCP peer sync on loopback and local HTTP requests.
[Live sync and signing remain disabled](https://github.com/lalalune/hyperliquid-source/blob/HEAD/src/hl-node/src/main.rs). No component
has demonstrated complete code and data identity with the captured node.
