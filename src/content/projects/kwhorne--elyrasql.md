---
repo: "kwhorne/ElyraSQL"
name: "ElyraSQL"
description: "A robust, MySQL-compatible SQL server in Rust — single ACID file, vector search (HNSW), and parallel OLAP."
readmeQualityOk: true
url: "https://github.com/kwhorne/ElyraSQL"
homepage: "https://elyracode.com/docs/sql-server"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["acid", "database", "dbms", "embedded-database", "hnsw", "mysql", "mysql-protocol", "olap", "rust", "sql"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 12
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-08T21:44:35Z"
lastCommitAt: "2026-12-22T20:11:40Z"
lastReleaseAt: "2026-07-09T18:56:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 60
maintainers: ["kwhorne"]
openGraphImageUrl: "https://opengraph.githubassets.com/03c77934b2d85b6604a99395f4482da4760a49ebfb81a4c000de785e8d6be3b5/kwhorne/ElyraSQL"
discussionCount: 2
---

# ElyraSQL

### The modern SQL database that speaks MySQL — one file, blazing fast, AI-ready.

**A robust, MySQL-compatible SQL server written in Rust.**

Single-file · ACID · OLAP-ready · vector-native · AI-native

### [📖 Read the docs at elyracode.com →](https://elyracode.com/docs/sql-server)

[Documentation](https://elyracode.com/docs/sql-server) ·
[Quick start](#quick-start) ·
[Benchmarks](https://github.com/kwhorne/ElyraSQL/blob/HEAD/BENCHMARKS.md) ·
[Framework guide](https://elyracode.com/docs/sql-server/frameworks/) ·
[Changelog](https://github.com/kwhorne/ElyraSQL/blob/HEAD/CHANGELOG.md)

---

## Drop-in for MySQL. Built for what comes next.

ElyraSQL speaks the **MySQL wire protocol**, so your existing clients, drivers
and frameworks — **Laravel, Django, Rails, Node, Go, Rust** — connect *unchanged*.
But underneath it's a fresh, Rust-native engine built for 2026: the **entire
database lives in a single crash-safe file**, large analytical queries run
through a **parallel streaming engine**, and **vector search + AI embeddings are
first-class SQL** — no bolt-on extensions, no second system to operate.
