---
repo: "ava-labs/firewood"
name: "firewood"
description: "Compaction-Less Database Optimized for Efficiently Storing Recent Merkleized Blockchain State"
readmeQualityOk: true
url: "https://github.com/ava-labs/firewood"
homepage: "https://ava-labs.github.io/firewood/"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
stars: 154
forks: 39
openIssues: 98
closedIssues: 488
watchers: 10
contributors: 38
recentReleases: 0
createdAt: "2023-04-12T16:04:59Z"
lastCommitAt: "2026-12-16T16:19:50Z"
lastReleaseAt: "2025-08-01T23:14:54Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 95
undervaluedScore: 45
maintainers: ["RodrigoVillar", "demosdemon", "rkuris"]
openGraphImageUrl: "https://opengraph.githubassets.com/e39ce0abfc1db1471792faed218b32cb509a9130007d92008daa47ffbd6c5556/ava-labs/firewood"
discussionCount: 0
---

# Firewood: Compaction-Less Database Optimized for Efficiently Storing Recent Merkleized Blockchain State

> :warning: Firewood is beta-level software.
> The Firewood API may change with little to no warning.

Firewood is an embedded key-value store, optimized to store recent Merkleized blockchain
state with minimal overhead. Most blockchains, including Avalanche's C-Chain and Ethereum, store their state in Merkle tries to support efficient generation and verification of state proofs.
Firewood is implemented from the ground up to directly store trie nodes on-disk.
Unlike most state management approaches in the field,
it is not built on top of a generic KV store such as LevelDB/RocksDB.
Firewood, like a B+-tree based database, directly uses the trie structure as the index on-disk.
There is no additional “emulation” of the logical trie to flatten out the data structure
to feed into the underlying database that is unaware of the data being stored.
The convenient byproduct of this approach is that iteration is still fast (for serving state sync queries)
but compaction is not required to maintain the index.
