---
repo: "Dicklesworthstone/frankenredis"
name: "frankenredis"
description: "Memory-safe clean-room Rust reimplementation of Redis 7.2.4 with drop-in RESP2/3 protocol parity across all 242 commands, strict/hardened compatibility modes, a Sentinel state machine, replication, and differential conformance against a live Redis 7.2.4 oracle plus Redis's own upstream Tcl test suite."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/frankenredis"
homepage: "https://github.com/Dicklesworthstone/frankenredis"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["clean-room", "compatibility", "conformance", "memory-safe", "redis", "reliability", "replication", "rust", "distributed-systems", "fuzz-testing"]
stars: 32
forks: 6
openIssues: 7
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-02-13T20:09:34Z"
lastCommitAt: "2026-12-13T19:23:36Z"
lastReleaseAt: "2026-11-25T23:03:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 54
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1157430439/befd4cfa-0eff-4df7-a998-4549798b0675"
---

# FrankenRedis

> **FrankenRedis is a Rust server targeting Redis 7.2.4.** It speaks RESP2 and RESP3 and supports persistence, replication, Cluster and Sentinel. It is pre-1.0. Test your client, data files and failover procedure on copies before switching traffic.

**Start here** · [Build from source](#from-source) · [Run a server](#quick-start) · [Check compatibility](#which-build-was-tested) · [Plan a migration](#migrating-from-vendored-redis) · [Embed the crates](#parse-and-emit-resp-without-running-a-server)
