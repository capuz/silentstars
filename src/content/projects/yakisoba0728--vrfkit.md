---
repo: "yakisoba0728/vrfkit"
name: "vrfkit"
description: "VALORANT replay (.vrf) parser and analysis toolkit — lossless, every value exported. Rust."
readmeQualityOk: true
url: "https://github.com/yakisoba0728/vrfkit"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [55, 45]
topics: ["game-replay", "parquet", "replay-parser", "rust", "unreal-engine", "valorant", "valorant-replay"]
stars: 37
forks: 20
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-08-05T12:18:02Z"
lastCommitAt: "2026-12-18T05:44:17Z"
lastReleaseAt: "2026-11-09T15:23:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 51
maintainers: ["yakisoba0728", "uesugi6111"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c7d0d6e7b8507e702f0b189be8c5ee2bd95a515087f7541025e3a395e153606/yakisoba0728/vrfkit"
---

# vrfkit

A Rust toolkit that parses VALORANT replay files (`.vrf`, Unreal Engine network
replay format), streams records through a Rust API and exports them to Parquet.
It reads 29 registered game builds, 11.06 through 13.11 (including
china-13.11), and ships a Python `tools/` suite that validates the output and
derives analytical views.

- **Workspace:** 10 crates (plus a test-only `dev/vrf-testkit` and the
  `extract-component-classes` tool). Edition 2024, MSRV 1.86, Apache-2.0.
- **Safety:** every workspace crate forbids unsafe Rust; that policy does not
  extend to third-party dependencies. Oodle-format decompression uses the Rust
  `oozextract` implementation, and default Parquet output uses native Zstd
  through `zstd-sys`.

> Derived from [ValorantReplayParser](https://github.com/michel-giehl/ValorantReplayParser)
> (MIT); see [`NOTICE.md`](https://github.com/yakisoba0728/vrfkit/blob/HEAD/NOTICE.md) for attribution and [Provenance](#provenance)
> for the audited upstream revisions.
> Not affiliated with, endorsed by, or approved by Riot Games.
