---
repo: "AlexeyKupershtokh/hotter"
name: "hotter"
description: "Keep your hot data hotter. A bounded concurrent Go cache with WaitRank eviction."
readmeQualityOk: true
url: "https://github.com/AlexeyKupershtokh/hotter"
homepage: "https://alexeykupershtokh.github.io/hotter/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [44, 20]
topics: ["cache", "cache-eviction", "go"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-14T17:17:06Z"
lastCommitAt: "2026-12-27T18:27:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 43
maintainers: ["AlexeyKupershtokh"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4ae3d6a51f60eb88545f1d859d89910ece33182d61f52825685c7735ed76c20/AlexeyKupershtokh/hotter"
---

# Hotter

**Keep your hot data hotter.**

Created by [Alexey Kupershtokh](https://github.com/AlexeyKupershtokh) · Inspired by [Otter](https://github.com/maypok86/otter)

Hotter is a bounded, concurrent in-memory cache for Go. It adapts to changing access patterns by learning how long keys take to return. Each partition stores keys and values in fixed arrays. During sustained reads, callers can look up keys in parallel and the eviction model learns from a sample of hits per key. The library uses only the Go standard library.

[Documentation](https://alexeykupershtokh.github.io/hotter/) · [How Hotter works](https://alexeykupershtokh.github.io/hotter/guide.html) · [Go reference](https://pkg.go.dev/github.com/AlexeyKupershtokh/hotter) · [Benchmarks](https://github.com/AlexeyKupershtokh/hotter/blob/HEAD/benchmarks/README.md)

## Install

Go 1.24 or newer on a 64-bit platform.

```sh
go get github.com/AlexeyKupershtokh/hotter@main
```
