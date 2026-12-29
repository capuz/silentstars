---
repo: "OliviaDB/oliviadb-rust"
name: "oliviadb-rust"
description: "Rust client for OliviaDB, the next-generation database for the agentic enterprise. Issues welcome."
readmeQualityOk: true
url: "https://github.com/OliviaDB/oliviadb-rust"
homepage: "https://docs.olivia-db.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ai-agents", "database-client", "oliviadb", "rust"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T22:41:22Z"
lastCommitAt: "2026-12-29T11:50:42Z"
lastReleaseAt: "2026-12-10T19:35:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 57
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/5d441121ee88f9e188c24a632753c008c455fd1c45d3ee465f44f064d8090096/OliviaDB/oliviadb-rust"
---

[OliviaDB](https://olivia-db.com) is the next-generation database for the agentic enterprise, where business
applications and AI agents operate on the same transactional data. This is its Rust client, crate
`oliviadb` (`oliviadb/`): your own structs as business records, ACID transactions, queries, history and
change streams, together with memory and state for AI agents. Apache-2.0 (`LICENSE`).
The crate `oliviadb-dli` (`oliviadb-dli/`) makes DL/I calls on OliviaDB's DL/I library, which
it loads at run time (see its [README](https://github.com/OliviaDB/oliviadb-rust/blob/HEAD/oliviadb-dli/README.md)).

## Quick start

You write two structs and a program that saves an account, withdraws money in a transaction and is
refused when the balance would go below zero. You need a current Rust toolchain and Docker.

`Cargo.toml`:

```toml
[package]
name = "bank"
version = "0.1.0"
edition = "2021"

[dependencies]
oliviadb = { version = "0.7.1" }
```
