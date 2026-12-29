---
repo: "EthanBlackburn/tangent"
name: "tangent"
description: "Have an LLM watch your Mac for break-ins."
readmeQualityOk: true
url: "https://github.com/EthanBlackburn/tangent"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["events", "logs", "pipeline", "runtime", "rust", "stream-processing", "wasi", "wasm", "webassembly"]
stars: 62
forks: 3
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2025-09-08T15:59:00Z"
lastCommitAt: "2026-12-29T22:52:02Z"
lastReleaseAt: "2026-11-24T19:57:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 50
maintainers: ["EthanBlackburn"]
openGraphImageUrl: "https://opengraph.githubassets.com/853cc38be73d5a3d933facf771ba29ee3a4c4e29c040f1131f075d3726e4f970/EthanBlackburn/tangent"
---

---

Modern compromises start on a developer's laptop — a poisoned npm or PyPI package, a trojanised editor extension, a fake take-home repo, or a prompt-injected coding agent grabbing `~/.aws`, `~/.ssh`, Keychain, or browser tokens. At most startups, nothing watches the laptop.

Tangent is a Mac app that watches it. A model reads your activity and flags anything suspicious. It then investigates each flag against the full local log before notifying you, and tells you in plain English what happened and what to check first.

**The model runs on your Mac.** A local model (Tangent Qwen3.6 REAP, 6.5 GB) does all of it, and nothing leaves the machine. It needs an Apple Silicon Mac (M1 or later) with 16 GB of memory.

## Quickstart

### 1. Install

Download [Tangent.dmg](https://github.com/EthanBlackburn/tangent/releases/latest/download/Tangent.dmg), open it, and drag Tangent to Applications.

Tangent needs macOS 14 or later, on an Apple Silicon Mac (M1 or later) with 16 GB of memory.

### 2. Open Tangent

Open Tangent from Applications. The first time, its window walks you through three things, a page at a time:
