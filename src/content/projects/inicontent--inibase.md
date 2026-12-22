---
repo: "inicontent/inibase"
name: "inibase"
description: "A file-based & memory-efficient, serverless, ACID compliant, relational database management system"
readmeQualityOk: true
url: "https://github.com/inicontent/inibase"
homepage: "https://www.npmjs.org/package/inibase"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [78, 22]
topics: ["database", "db", "firebase", "mongodb", "mongoose", "nodejs", "nosql", "sql", "supabase", "typescript"]
stars: 29
forks: 4
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2023-09-11T17:52:52Z"
lastCommitAt: "2026-12-22T10:39:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 56
maintainers: ["kamatil-dev", "Pteam-sa"]
openGraphImageUrl: "https://opengraph.githubassets.com/be1ef56f62f6b82e6d3490c089204d8f6e83870f8801c70aa16a231d7607d618/inicontent/inibase"
discussionCount: 1
---

# iniBase :pencil:

> A file-based & memory-efficient, serverless relational database with **crash-atomic ACID: single-table DML + multi-table transactions** :fire: — per-table writer locks, write-ahead journal + crash recovery, fsync-backed durability, and a `begin`/`commit`/`rollback` transaction API (exact scope in [Durability & crash safety](#durability--crash-safety)).

**[Quick start](#usage) · [How it works](#how-it-works) · [Durability](#durability--crash-safety) · [Benchmarks](#benchmark)**

## Storage and write performance

In the **100,000-record CMS workload**, iniBase with gzip compression used **12.14 MiB of allocated disk** at the end of the run, compared with **149.48 MiB** for SQLite and **330.14 MiB** for the full PostgreSQL cluster, including its WAL.

Automatic incremental writes brought median single-record update and delete times down to **11.79 ms** and **9.96 ms** in this workload, compared with **101.72 ms** and **1,055.14 ms** in the earlier iniBase build that rewrote columns. SQLite and PostgreSQL each took about **4 ms** per operation.
