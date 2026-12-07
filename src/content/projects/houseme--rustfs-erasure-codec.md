---
repo: "houseme/rustfs-erasure-codec"
name: "rustfs-erasure-codec"
description: "Reed-Solomon erasure coding in Rust with runtime SIMD dispatch, Leopard-GF8 codec, and WASM support"
readmeQualityOk: true
url: "https://github.com/houseme/rustfs-erasure-codec"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 21
recentReleases: 1
createdAt: "2026-09-16T04:28:27Z"
lastCommitAt: "2026-12-07T14:01:58Z"
lastReleaseAt: "2026-11-13T03:42:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 53
maintainers: ["houseme", "zhi22915"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4b44021d4cfef628a8ff3c224c52612c872f1521017940dab198c37e2a8df25/houseme/rustfs-erasure-codec"
---

# rustfs-erasure-codec

English | [Chinese](https://github.com/houseme/rustfs-erasure-codec/blob/HEAD/README_CN.md)

`rustfs-erasure-codec` is a Rust 2024 Reed-Solomon erasure-coding library for
memory-resident shards, targeted recovery, progressive recovery, and block-based
streaming workloads.

The current `9.1.0` line provides:

- classic Reed-Solomon over `GF(2^8)` and `GF(2^16)`
- Leopard GF8 and Leopard GF16 codec families
- runtime-dispatched SIMD backends for `galois_8`
- reusable verification and reconstruction workspaces
- targeted and progressive recovery APIs
- block streaming encode, verify, and reconstruct APIs
- `no_std` support and a WASM companion crate

WASM bindings live in [wasm/README.md](https://github.com/houseme/rustfs-erasure-codec/blob/HEAD/wasm/README.md).

## Install

Default `std` build:

```toml
[dependencies]
rustfs-erasure-codec = "9.1.0"
```

Enable all supported SIMD backends:

```toml
[dependencies]
rustfs-erasure-codec = { version = "9.1.0", features = ["simd-accel"] }
```

Enable only the backend family you deploy:
