---
repo: "gaissmai/iprbench"
name: "iprbench"
description: "benchmarks for some golang IP routing table implementations"
readmeQualityOk: true
url: "https://github.com/gaissmai/iprbench"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-03-09T22:58:37Z"
lastCommitAt: "2026-12-27T15:40:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 52
maintainers: ["gaissmai", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e9c75eb83d615f7d1168894de8bf0067911834ff182adc0afd2c9e5da83a271/gaissmai/iprbench"
---

# iprbench

Benchmarks of IP routing table implementations in Go, on the full Internet table:

| | structure | `Lookup`, longest match with value | `Contains`, any match | updates |
|---|---|---|---|---|
| [`bart.Table`](https://github.com/gaissmai/bart) | multibit trie | `Lookup` | `Contains` | yes, also persistent and in transactions |
| `bart.Lite` | the same trie, without values | | `Contains` | yes |
| `bart.Frozen` | immutable flat copy of a `bart.Table`, by `Freeze` | `Lookup` | `Contains` | no |
| `bart.LiteFrozen` | immutable flat copy of a `bart.Lite`, by `Freeze` | | `Contains` | no |
| [`netipz.IPSet`](https://github.com/oschwald/netipz) | merged sorted range boundaries, jump table over the top bits or bitmaps of the /24s and /48s | | `Contains` | no, made by a builder |
| [`cidr.Table`](https://github.com/netstar-labs/cidr) | disjoint sorted ranges, binary search | `Lookup` | | no, made by a builder |
| `cidr.Set` | merged sorted ranges, binary search | | `Contains` | no, made by a builder |
| [`netipds`](https://github.com/aromatt/netipds) | binary radix trie, the immutable `PrefixMap` | `ParentOf` | `Encompasses` | on the `PrefixMapBuilder` |
