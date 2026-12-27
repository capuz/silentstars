---
repo: "elitan/kvist"
name: "kvist"
description: "Give every AI agent its own database. Postgres-compatible, with instant, disposable branches. Built in Rust."
readmeQualityOk: true
url: "https://github.com/elitan/kvist"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["postgres", "postgresql", "database", "ai-agents", "copy-on-write", "database-branching", "rust", "self-hosted", "sql", "vector-search"]
stars: 220
forks: 3
openIssues: 1
closedIssues: 47
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2025-10-05T18:56:48Z"
lastCommitAt: "2026-12-27T18:29:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 40
maintainers: ["elitan"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd0b363ff6a3f643f7841a046c963a567ffbeb968f69f2c6d2c2e4a980532ce7/elitan/kvist"
---

Kvist is a Postgres-compatible database that branches instantly.<br>
  Each agent gets its own copy of your data. If it breaks something, throw the branch away.

https://github.com/user-attachments/assets/a9b88ee4-426f-4358-81d9-6d080127ee7c

Agents do better work with real data, but one bad command can ruin it. If they all share one test database, they also break each other's work.

With Kvist, every agent gets its own branch:

- **Instant.** Creating 1,000 branches of a 100,000-row database took 59 ms on an M5 Mac.
- **Tiny.** Those 1,000 branches added about 1 MB of disk. A branch only stores what the agent changes.
- **Light.** A branch isn't another server. With 1,000 connections open, each writing to its own branch, one Kvist server used 68 MB of memory.
- **Separate.** Each branch has its own connection string and password. An agent can't switch to another branch from SQL.
- **Disposable.** Delete the branch when the task is done. There is nothing to restore.

It works the same way for test runs, CI, preview environments and local development.

## Install

You need [Rust](https://rustup.rs) and a C compiler. The build takes a few minutes:
