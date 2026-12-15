---
repo: "bouine-cache/bouine"
name: "bouine"
description: "⚡ Bouine is a cloud-native HTTP cache in Go - RFC9111 compliant, zero-alloc hit path, gossip clustering, no external K/V store"
readmeQualityOk: true
url: "https://github.com/bouine-cache/bouine"
homepage: "https://bouine.org"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["http-cache", "zero-allocation", "cache", "cdn", "golang", "http", "kubernetes", "reverse-proxy", "rfc9111"]
stars: 6
forks: 4
openIssues: 12
closedIssues: 309
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2022-02-14T19:00:36Z"
lastCommitAt: "2026-12-15T16:54:58Z"
lastReleaseAt: "2026-06-25T15:17:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 91
maintainers: ["thylong", "chridupin-33", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f15c77f9443675540beca17f5d1683c777c45769a6852d89443dd92b8672b000/bouine-cache/bouine"
discussionCount: 0
---

bouine is a cloud-native HTTP cache in Go — RFC 9111
compliant, zero-alloc hit path, gossip clustering, no external K/V store.
It targets the same problem space as a classic HTTP cache but is designed from day one for Kubernetes, multi-instance clustering, and first-class observability.

> Status: **v1.0-rc** — core caching, clustering, negative caching,
> jittered TTLs, soft-purge, and the Go SDK are shipped. Validated on k3s
> with 3-node gossip cluster.
> `make conformance` scores **349/365 (95.6%)** on
> [`http-tests/cache-tests`](https://github.com/http-tests/cache-tests).
> See [`CHANGELOG.md`](https://github.com/bouine-cache/bouine/blob/HEAD/CHANGELOG.md) for what's shipped and what's deferred
> (prefetching, HTTP/3, VCL shim, and AI insights are not yet implemented).

---
