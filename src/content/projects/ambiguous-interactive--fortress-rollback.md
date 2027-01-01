---
repo: "Ambiguous-Interactive/fortress-rollback"
name: "fortress-rollback"
description: "Fortress Rollback is an AI fork of GGRS focusing around correctness, configurability, observability, and zero runtime panics."
readmeQualityOk: true
url: "https://github.com/Ambiguous-Interactive/fortress-rollback"
homepage: "https://ambiguous-interactive.github.io/fortress-rollback/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [72, 20]
stars: 5
forks: 1
openIssues: 101
closedIssues: 378
watchers: 0
contributors: 15
recentReleases: 5
createdAt: "2025-12-06T03:59:42Z"
lastCommitAt: "2026-12-31T22:47:32Z"
lastReleaseAt: "2026-12-27T09:43:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 93
maintainers: ["wallstop", "dependabot[bot]", "bot-auto-commit[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f39e58a6daafe052574b410234f5f8fa9e089794562d5ee9c43895922f3234c/Ambiguous-Interactive/fortress-rollback"
postedAt: "2026-12-20T09:50:58.466Z"
---

# Fortress Rollback

Fortress Rollback is a correctness-first peer-to-peer rollback networking library for
deterministic multiplayer games. It uses 100% safe Rust (`#![forbid(unsafe_code)]`), returns
recoverable errors instead of panicking in production code, and exposes a request-driven game
loop: advance the session, then fulfill the ordered save, load, and simulation requests it returns.

The project began as a hardened fork of [GGRS](https://github.com/gschup/ggrs) and now includes
graceful peer drop, runtime input delay, redundant-host spectators, and opt-in hot-join.

> **Warning**
>
> Fortress Rollback is alpha software. Expect API changes before 1.0 and test upgrades against
> your game before release. The project follows semantic versioning to the extent possible.

## Install and Try It

Add the library and Serde derives to your game:

```toml
[dependencies]
fortress-rollback = "0.17"
serde = { version = "1", features = ["derive"] }
```

To see a complete deterministic loop first, clone this repository and run:

```bash
cargo run --example sync_test
```
