---
repo: "ZcashFoundation/zinder"
name: "zinder"
description: "A service-oriented Zcash indexer in Rust. Native WalletQuery gRPC API plus drop-in lightwalletd compatibility, one writer to canonical RocksDB, independently scalable read planes."
readmeQualityOk: true
url: "https://github.com/ZcashFoundation/zinder"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["blockchain", "grpc", "indexer", "rocksdb", "rust", "wallet", "zcash", "zebra", "lightwalletd"]
stars: 8
forks: 2
openIssues: 127
closedIssues: 282
watchers: 1
contributors: 4
recentReleases: 7
createdAt: "2026-04-28T21:33:28Z"
lastCommitAt: "2026-12-11T19:53:21Z"
lastReleaseAt: "2026-11-15T05:33:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 63
maintainers: ["gustavovalverde", "yash251"]
openGraphImageUrl: "https://opengraph.githubassets.com/17cbc25e7544767c84ed01ec90d4a7805315ffb935da442ed24b8603fdc5c813/ZcashFoundation/zinder"
---

# Zinder

> **Important**
>
> The `nu8` branch is an experimental NU8 preview. It decodes ZIP 248 version 7
> with group ID `0x8787A320`, ZIP 273 post-quantum transparent inputs and
> outputs, and ZIP 233 NSM value pool deltas (bundle type 6) through
> `zebra-chain 19.0.0`, the release Zebra 8.0.0-rc.1 uses, and its librustzcash
> pre-release stack. Use a dedicated fork store and the
> experimental image tags. The tagged releases have their own decoder pins and
> network qualification.

> **Warning**
>
> **Zinder is alpha.** APIs, storage layouts, and deployment topology will change, and a tagged release is not a stability promise. Pin exact versions and expect breaking upgrades.
