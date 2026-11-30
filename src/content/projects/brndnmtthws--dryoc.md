---
repo: "brndnmtthws/dryoc"
name: "dryoc"
description: "Don't Roll Your Own Crypto: fast, type-safe, pure-Rust cryptography with post-quantum support"
readmeQualityOk: true
url: "https://github.com/brndnmtthws/dryoc"
homepage: "https://docs.rs/dryoc"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["libsodium", "crypto", "rust", "cryptography", "cryptography-library", "nacl", "ml-kem", "post-quantum-cryptography", "wasm"]
stars: 348
forks: 22
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2020-12-19T18:16:33Z"
lastCommitAt: "2026-11-30T15:20:20Z"
lastReleaseAt: "2024-09-14T12:20:53Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded", "community_hub"]
healthScore: 83
undervaluedScore: 36
maintainers: ["brndnmtthws", "gabref"]
openGraphImageUrl: "https://opengraph.githubassets.com/39e906001b9b8416551bae6908ff3e7a481554dd8b8bc5abcde719068150d413/brndnmtthws/dryoc"
fundingLinks: ["GITHUB:https://github.com/brndnmtthws"]
discussionCount: 26
---

[💬 Join the Matrix chat](https://matrix.to/#/#dryoc:frens.io)

# dryoc: Don't Roll Your Own Crypto™<sup>[^1]</sup>

**dryoc** is a pure-Rust cryptography library. It is faster than libsodium on common workloads (up to **4x**, see [benchmarks](https://github.com/brndnmtthws/dryoc/blob/HEAD/BENCHMARKS.md)), with post-quantum cryptography (ML-KEM-768, X-Wing hybrid, HPKE), protected memory, and `#![no_std]` support.

## Why dryoc?

* **Fast:** Pure Rust kernels with runtime CPU feature detection (AVX-512, AVX2, NEON, SVE2) that outperform libsodium's C implementations on common workloads.
* **Post-quantum ready:** ML-KEM-768 key encapsulation, X-Wing hybrid (ML-KEM + X25519), and RFC 9180 HPKE sealed boxes.
* **Type-safe API:** Fixed-size Rust types for keys, nonces, and ciphertexts that catch length and type errors at compile time.
* **Libsodium compatible:** `crypto_*` API matching libsodium wire formats and functions for integration or migration (see [compatibility notes](https://github.com/brndnmtthws/dryoc/blob/HEAD/COMPATIBILITY.md)).
