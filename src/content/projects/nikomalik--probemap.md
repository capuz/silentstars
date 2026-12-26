---
repo: "NikoMalik/probemap"
name: "probemap"
description: "simd swiss table based map"
readmeQualityOk: true
url: "https://github.com/NikoMalik/probemap"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 36
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-04T14:52:08Z"
lastCommitAt: "2026-12-26T20:44:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 32
maintainers: ["NikoMalik"]
openGraphImageUrl: "https://opengraph.githubassets.com/20a149fdc04be3d0b93129a7360e0c2110800848f6cff2bf8f3a706e0b506a2a/NikoMalik/probemap"
---

# probemap

A SwissTable hash map with direct SIMD — works on **stable Rust**.

## Features

- **Drop-in `HashMap` / `HashSet`** with the `std` API, including the entry API
- **SIMD on every major target**: SSE2 on x86_64, NEON on aarch64, SWAR (8 bytes as one `u64`) everywhere else
- **`KeyExtract` trait** — store only values when the key is embedded in the value
- **Pluggable `BuildHasher`** — default `AutoHasher` (FxHash for integers, an FxHash variant for byte slices that reads keys of 8 to 16 bytes with two loads), swap for any hasher
- **Custom allocator support** via `allocator-api2` (stable polyfill for the Allocator API)
- **`Send` / `Sync`** like `std` collections
- **Zero-cost empty table** — `new()` does not allocate, the first insert allocates 8 slots
- **Tombstone cleanup without growing** — delete-heavy workloads rehash in place instead of doubling
- **`reserve` / `try_reserve` / `shrink_to_fit`**, `with_capacity(n)` really holds `n` items
- **Bulk `memcpy` clone** for `Copy` types
- **87% load factor** with triangular group probing (`--cfg probemap_linear` switches to linear)
