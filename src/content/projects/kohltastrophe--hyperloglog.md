---
repo: "kohltastrophe/hyperloglog"
name: "hyperloglog"
description: "Efficient HyperLogLog++ implementation for Luau."
readmeQualityOk: true
url: "https://github.com/kohltastrophe/hyperloglog"
language: "Luau"
languages: ["Luau"]
languagePcts: [94]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-11-14T02:44:55Z"
lastCommitAt: "2026-12-06T12:20:41Z"
lastReleaseAt: "2026-11-04T22:57:30Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 79
undervaluedScore: 40
maintainers: ["kohltastrophe"]
openGraphImageUrl: "https://opengraph.githubassets.com/be5218a663cf6ada6fb37dba24165be19a6baf2c49ac34e05df705908dcb7695/kohltastrophe/hyperloglog"
fundingLinks: ["GITHUB:https://github.com/kohltastrophe", "KO_FI:https://ko-fi.com/kohltastrophe"]
---

# HyperLogLog

A HyperLogLog++ cardinality estimator for Luau. It counts distinct numbers, strings, and buffers using at most 16 KB of register memory at the default precision (`p = 14`, ~0.81% standard error).

- **Low memory:** Starts in a compact sparse `buffer` for small sets and promotes to a fixed `1 + 2^p` byte `buffer` once more than $3m / 16$ registers are set.
- **Accurate across all sizes:** Uses LinearCounting for small sets and HyperLogLog++ bias correction below $5m$ across all precisions ($p \in [4, 18]$).
- **Built-in serialization:** [`serialize`](#hyperloglogserialize) and [`deserialize`](#hyperloglogdeserializedata) pack and validate estimators into a standalone `buffer` for `DataStore` or `MessagingService`.
- **Cross-server merging:** [`merge`](#hyperloglogmergeother), [`clone`](#hyperloglogclone), and [`clear`](#hyperloglogclear) combine, copy, and reset estimators for multi-server and rolling-window metrics.
