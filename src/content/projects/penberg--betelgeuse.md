---
repo: "penberg/betelgeuse"
name: "betelgeuse"
description: "Asynchronous I/O for Rust, without async. Nothing runs implicitly."
readmeQualityOk: true
url: "https://github.com/penberg/betelgeuse"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["async", "deterministic-simulation", "io", "rust"]
stars: 82
forks: 6
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-04-22T11:07:53Z"
lastCommitAt: "2026-12-14T19:55:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 63
undervaluedScore: 15
maintainers: ["penberg"]
openGraphImageUrl: "https://opengraph.githubassets.com/aada39f5a6fb5daf4752187ccdaa51662ec1f1e061033267c1505fd257508d95/penberg/betelgeuse"
---

## 💡 Why

Asynchronous I/O is a must for modern servers: blocking a thread per operation does not scale because it cannot leverage the parallelism of storage and network devices. In Rust, that usually means using futures with `async` and `await`, backed by a large ecosystem including [Tokio](https://tokio.rs/). However, the futures model has problems that matter for high-performance servers under load [[2]](#-references):

- The model is designed for multi-threading, which can itself hinder high performance due to synchronization.
- You can spawn any amount of work by default until queues grow beyond memory limits.
- Work-stealing moves computation between cores, resulting in CPU cache misses.
