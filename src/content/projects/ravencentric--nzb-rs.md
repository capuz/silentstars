---
repo: "Ravencentric/nzb-rs"
name: "nzb-rs"
description: "A spec compliant parser for NZB files"
readmeQualityOk: true
url: "https://github.com/Ravencentric/nzb-rs"
homepage: "https://crates.io/crates/nzb-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["nzb", "parser", "usenet"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-01-14T14:15:33Z"
lastCommitAt: "2026-12-21T19:48:42Z"
lastReleaseAt: "2025-02-05T17:31:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 66
maintainers: ["Ravencentric"]
openGraphImageUrl: "https://opengraph.githubassets.com/6722c472273a6fa303e70b4e4de0a2b6c1461b7e6d9cc4dd59c761adbd9c64a3/Ravencentric/nzb-rs"
---

nzb-rs
========

`nzb-rs` is a [spec](https://sabnzbd.org/wiki/extra/nzb-spec) compliant parser for [NZB](https://en.wikipedia.org/wiki/NZB) files.

## Installation

`nzb-rs` is available on [crates.io](https://crates.io/crates/nzb-rs), so you can simply use [cargo](https://github.com/rust-lang/cargo) to install it.

```console
cargo add nzb-rs
```

Features:

- `gzip` *(enabled by default)*: Enables transparent decompression of gzip-compressed NZB inputs in `Nzb::from_bytes` and `Nzb::from_file`.
- `serde`: Enables serialization and deserialization via [serde](https://crates.io/crates/serde).
