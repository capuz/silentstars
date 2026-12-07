---
repo: "eloqdata/lavik"
name: "lavik"
description: "Redis-compatible key-value store with in-memory performance but NVMe-backed storage."
readmeQualityOk: true
url: "https://github.com/eloqdata/lavik"
homepage: "https://lavik.dev"
language: "C++"
languages: ["C++"]
languagePcts: [85]
topics: ["cache", "kvstore"]
stars: 132
forks: 6
openIssues: 18
closedIssues: 123
watchers: 0
contributors: 7
recentReleases: 7
createdAt: "2026-04-15T16:00:43Z"
lastCommitAt: "2026-12-07T10:35:47Z"
lastReleaseAt: "2026-09-17T15:52:32Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 97
undervaluedScore: 40
maintainers: ["thweetkomputer"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3a2b58fd584bae3ded0a90fc8aeff8cfd2941152f7491781fdc579fa59a304e/eloqdata/lavik"
discussionCount: 1
---

# Lavik

### In-memory performance. NVMe-backed capacity. Redis-compatible.

Lavik is built around a simple idea: use high-performance NVMe storage instead 
of DRAM for the data capacity tier, then optimize every layer of the I/O path
until disk-resident workloads reach performance territory once reserved for
in-memory services.

**Keep the Redis interface. Break the memory-capacity ceiling.**

Other languages: [简体中文](https://github.com/eloqdata/lavik/blob/HEAD/README.zh-CN.md)

Lavik is a Linux C++23 key-value server that speaks RESP2 and RESP3. It keeps
a compact key index in DRAM and stores data on files, raw block devices, or
SPDK NVMe namespaces, so capacity scales with storage. Networking uses kernel
TCP with io_uring by default, with an optional
[experimental DPDK backend](https://github.com/eloqdata/lavik/blob/HEAD/docs/operations/building-and-packaging.md#experimental-dpdk-networking).
