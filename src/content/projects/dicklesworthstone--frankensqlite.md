---
repo: "Dicklesworthstone/frankensqlite"
name: "frankensqlite"
description: "Independent ground-up Rust reimplementation of SQLite with page-level MVCC concurrent writers (serializable snapshot isolation), compatible with standard SQLite files, and RaptorQ erasure-coded self-healing durability."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/frankensqlite"
homepage: "https://frankensqlite.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["database", "mvcc", "raptorq", "rust", "sqlite"]
stars: 260
forks: 52
openIssues: 35
closedIssues: 499
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2026-02-07T04:12:42Z"
lastCommitAt: "2026-12-27T15:26:03Z"
lastReleaseAt: "2026-08-20T08:49:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 38
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/e366c640f3f578b5cbd7575f4aeb8cb0d4eda53161acd64d548c1e63054cb9f1/Dicklesworthstone/frankensqlite"
---

---

## TL;DR

**The Problem:** SQLite allows only one writer at a time. A single lock byte (`WAL_WRITE_LOCK` at `wal.c:3698`) serializes all writers. For write-heavy workloads, this bottleneck caps throughput regardless of how many cores you have. Torn writes and bit-flips can corrupt the database with no self-repair mechanism.

**The Solution:** FrankenSQLite reimplements SQLite from scratch in Rust, with a safe engine core and two architectural innovations:

1. **MVCC Concurrent Writers.** The single-writer lock is replaced with page-level Multi-Version Concurrency Control. Writers that touch different pages can overlap their page work, while commit validation and publication still contain coordinated sections. Serializable Snapshot Isolation (SSI) tracks write-skew dependencies by default. Under `BEGIN CONCURRENT`, a safe write-merge ladder (intent replay + structured page patches) merges cell-disjoint writes to the same table leaf page at commit (`PRAGMA fsqlite.write_merge = SAFE`, the default); any other same-page conflict aborts with `SQLITE_BUSY_SNAPSHOT` and retries.
