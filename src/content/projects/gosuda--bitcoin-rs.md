---
repo: "gosuda/bitcoin-rs"
name: "bitcoin-rs"
description: "Independent bitcoin full node in Rust"
readmeQualityOk: true
url: "https://github.com/gosuda/bitcoin-rs"
homepage: "https://bitcoin-rs.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["bitcoin", "btc", "cryptocurrency", "p2p", "rust", "bitcoin-node", "blockchain", "consensus", "cryptography", "full-node"]
stars: 66
forks: 9
openIssues: 4
closedIssues: 314
watchers: 1
contributors: 21
recentReleases: 0
createdAt: "2026-05-19T09:02:30Z"
lastCommitAt: "2026-12-11T17:33:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 40
maintainers: ["metaphoric-dev", "DPS0340", "gosunuts"]
openGraphImageUrl: "https://opengraph.githubassets.com/131cd47a4387e0631f2479abaec0ad7e6bc251a3f65095d2be5665c7451e77d2/gosuda/bitcoin-rs"
discussionCount: 1
---

# bitcoin-rs

**Build on Bitcoin. Inside Rust.**

[Getting started](https://github.com/gosuda/bitcoin-rs/blob/HEAD/docs/getting-started.md) ·
[Documentation](https://github.com/gosuda/bitcoin-rs/blob/HEAD/docs/README.md) ·
[Compatibility matrix](https://github.com/gosuda/bitcoin-rs/blob/HEAD/docs/api/ecosystem-compat.toml) ·
[Contributing](https://github.com/gosuda/bitcoin-rs/blob/HEAD/CONTRIBUTING.md) ·
[Limitations](#compatibility-and-limitations)

The [mdBook handbook](https://bitcoin-rs.org) is the chapter-by-chapter guide to running, embedding, and verifying the node; build it with `mdbook build docs/book`.

---

## What is this

`bitcoin-rs` is an independent Bitcoin full-node daemon and embeddable Rust workspace. Developers run a node from source or attach typed components directly to node state, with Core-compatible P2P, JSON-RPC, REST, ZMQ, and Esplora HTTP on the outside.

Unlike the `rust-bitcoin` library crates it builds on, `bitcoin-rs` owns chainstate, storage, sync, mempool, mining templates, and servers.
