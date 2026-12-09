---
repo: "nhrbuilds/kryptondb"
name: "kryptondb"
description: "KryptonDB — Lightweight MongoDB-compatible database for tests and AI agents. Written in Rust. Hundreds of isolated, disposable databases in one process ⚛️"
readmeQualityOk: true
url: "https://github.com/nhrbuilds/kryptondb"
homepage: "https://nhrdev.com/kryptondb"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["ai-agents", "coding-agents", "database-branching", "database-testing", "developer-tools", "disposable-databases", "document-database", "ephemeral-database", "in-memory-database", "integration-testing"]
stars: 30
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-01T09:43:32Z"
lastCommitAt: "2026-12-09T16:39:20Z"
lastReleaseAt: "2026-12-09T13:53:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["nowshad-hossain-rahat"]
openGraphImageUrl: "https://opengraph.githubassets.com/db3bff10cd32aebfdb52b6e491d93398fe17ddbc3c419610eca4708ce7592fcf/nhrbuilds/kryptondb"
---

**Give every test, CI job, and AI coding agent its own temporary database.**

KryptonDB runs on your computer and accepts MongoDB-compatible clients. Start with one database, create isolated branches when you need them, and remove them when the work is done.

[Install](#install) · [Try it](#try-it) · [How it compares](#how-it-compares-with-mongodb) · [User guide](https://github.com/nhrbuilds/kryptondb/blob/HEAD/docs/using-kryptondb.md) · [What to know](#what-to-know-before-you-use-it)

## What KryptonDB does

KryptonDB is a local document database for temporary work. Use it when several tests, CI jobs, or coding agents need separate MongoDB-compatible databases without sharing their changes.

The template is your starting database. A branch is a separate temporary database made from it. Start KryptonDB once, then create a branch for each test, CI job, or AI coding agent. Each branch keeps its own changes and expires after its idle time limit.

```text
template database
  ├── test branch
  ├── CI branch
  └── agent branch
```
