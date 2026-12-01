---
repo: "KingresDB/Kingres"
name: "Kingres"
description: "KingresDB is a thin fork of PostgreSQL. It shards tables across servers, keeps tamper-evident ledger tables, and puts a web console on every node. One package: install it and the node has everything."
readmeQualityOk: true
url: "https://github.com/KingresDB/Kingres"
homepage: "https://kingresdb.com"
language: "C"
languages: ["C"]
languagePcts: [55]
topics: ["distributed-database", "multi-master-replication", "postgresql", "postgresql-extension", "sharding", "ledger"]
stars: 17
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 8
createdAt: "2026-11-14T14:26:01Z"
lastCommitAt: "2026-12-01T20:48:24Z"
lastReleaseAt: "2026-12-01T21:49:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 49
maintainers: ["RooyeKhat"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457831729/772636c7-23d7-4a21-94ec-dc647af03045"
discussionCount: 1
---

KingresDB
=========

KingresDB (short name `kingres`) is a database derived from PostgreSQL.  It
adds sharding, a tamper-evident ledger with a standalone verifier, a cluster
control plane with a REST API and a web console, and analytics extensions
(approximate aggregates, time partitioning, columnar storage).  Most of the
new behaviour is in extensions (`contrib/kingres_*`) and in the `kingres/`
directory; the rest of this tree is the PostgreSQL source it is based on.  It
is built for PostgreSQL 18 (this branch) and for PostgreSQL 19 (branch
`kingres-19`), from one source of each extension.
