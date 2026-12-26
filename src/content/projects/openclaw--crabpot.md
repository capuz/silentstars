---
repo: "openclaw/crabpot"
name: "crabpot"
description: "Compatibility testbed for OpenClaw community plugins and plugin seams 🦀"
readmeQualityOk: true
url: "https://github.com/openclaw/crabpot"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
stars: 21
forks: 12
openIssues: 3
closedIssues: 4
watchers: 1
contributors: 24
recentReleases: 2
createdAt: "2026-04-25T19:12:03Z"
lastCommitAt: "2026-12-26T12:01:29Z"
lastReleaseAt: "2026-12-24T17:22:23Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 88
undervaluedScore: 55
maintainers: ["vincentkoc", "github-actions[bot]", "steipete"]
openGraphImageUrl: "https://opengraph.githubassets.com/7029305339e0b972148fe2f9b75a396b9b0dc4fc02634ae3e205536af2f04d5c/openclaw/crabpot"
fundingLinks: ["GITHUB:https://github.com/openclaw"]
---

# 🦀 crabpot

**Goto: [Latest Published](https://github.com/openclaw/crabpot/tree/main) | [Latest Beta](https://github.com/openclaw/crabpot/tree/crab-beta) | [Main Development](https://github.com/openclaw/crabpot/tree/crab-development)**

**Compatibility trap for OpenClaw plugin contracts.** `crabpot` keeps a curated set of real community plugins pinned under `plugins/` and runs seam-focused compatibility checks against OpenClaw plugin APIs. The goal is to catch contract drift before external plugin authors do. Built on top of `plugin-inspector`, the testing harness for OpenClaw.

## Reporting Data

`main` follows a promoted green OpenClaw source pin plus npm `latest` plugin artifacts, with bundled fixtures source-packed from that pinned checkout. `crab-beta` follows beta npm dist-tags for externalized packages and source-packs bundled fixtures. `crab-development` checks `openclaw/openclaw` main against source-packed official plugin artifacts from that same OpenClaw checkout.
- **Last dashboard update:** Dec 26, 2026, 11:51 UTC
