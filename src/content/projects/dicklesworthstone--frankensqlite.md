---
repo: "Dicklesworthstone/frankensqlite"
name: "frankensqlite"
description: "Independent ground-up Rust reimplementation of SQLite with page-level MVCC concurrent writers (serializable snapshot isolation), compatible with standard SQLite files, and RaptorQ erasure-coded self-healing durability."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/frankensqlite"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["database", "mvcc", "raptorq", "rust", "sqlite"]
stars: 259
forks: 53
openIssues: 52
closedIssues: 481
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2026-02-07T04:12:42Z"
lastCommitAt: "2026-12-19T16:45:47Z"
lastReleaseAt: "2026-08-20T08:49:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 35
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/a291ff4731f6f2a1a874d3010f6e8ca57f35406d4e1a09e79758641950910785/Dicklesworthstone/frankensqlite"
---

---

## TL;DR

**The Problem:** SQLite allows only one writer at a time. A single lock byte (`WAL_WRITE_LOCK` at `wal.c:3698`) serializes all writers. For write-heavy workloads, this bottleneck caps throughput regardless of how many cores you have. Torn writes and bit-flips can corrupt the database with no self-repair mechanism.

**The Solution:** FrankenSQLite reimplements SQLite from scratch in Rust, with a safe engine core and two architectural innovations:

1. **MVCC Concurrent Writers.** The single-writer lock is replaced with page-level Multi-Version Concurrency Control. Writers that touch different pages can overlap their page work, while commit validation and publication still contain coordinated sections. Serializable Snapshot Isolation (SSI) tracks write-skew dependencies by default. A safe write-merge ladder (intent replay + structured page patches) is present as dormant/tested implementation work but is not yet wired into the live commit path; current same-page base drift aborts and retries.
