---
repo: "ringline-rs/ringline"
name: "ringline"
description: "A performance focused io_uring async runtime for Rust"
readmeQualityOk: true
url: "https://github.com/ringline-rs/ringline"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 9
forks: 4
openIssues: 7
closedIssues: 149
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-20T22:58:08Z"
lastCommitAt: "2026-12-29T07:25:40Z"
lastReleaseAt: "2026-07-16T18:45:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 71
maintainers: ["brayniac"]
openGraphImageUrl: "https://opengraph.githubassets.com/5108c8cd73cd9694f8693ddd17b820bdec8cc87e1dd43950fa9f46c83a7b27a8/ringline-rs/ringline"
---

# ringline

**Thread-per-core async I/O with an io_uring backend for Linux and a portable
Mio backend.**

ringline is a thread-per-core I/O framework. It provides an async/await API
(`AsyncEventHandler`) on a single-threaded executor with no work-stealing.

## What ringline is

- An io_uring backend that exploits advanced kernel features: TCP and Unix
  receives directly into a per-connection buffer (with `tls-buffered`, TLS
  receives into a pooled worker buffer), ring-provided buffers for UDP,
  SendMsgZc (zero-copy send), fixed file table
- A Mio backend for macOS and other Unix targets, for Linux kernels older
  than 6.8 (automatic build-time fallback), and for Linux builds using
  `force-mio`
- Thread-per-core with CPU pinning — no work-stealing, no task migration

## What ringline is NOT

- A Tokio replacement (different abstractions, not API-compatible)
- A general-purpose task scheduler (all tasks are `!Send`, pinned to cores)
