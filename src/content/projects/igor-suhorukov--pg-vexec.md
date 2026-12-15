---
repo: "igor-suhorukov/pg_vexec"
name: "pg_vexec"
description: "Faster analytics on standard PostgreSQL 19 ! Vectorized query planner and executor for PostgreSQL. It is built as extensions on the hooks PostgreSQL already has, with no fork."
readmeQualityOk: true
url: "https://github.com/igor-suhorukov/pg_vexec"
homepage: "https://igor-suhorukov.github.io/blog/2026/10/07/vectorized-postgresql-extension/"
language: "C"
languages: ["C"]
languagePcts: [73]
topics: ["postgresql", "sqlexecutor", "vectorization", "sqlplanner", "mobilitydb", "postgis"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-07T12:59:43Z"
lastCommitAt: "2026-12-15T10:06:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: ["igor-suhorukov"]
openGraphImageUrl: "https://opengraph.githubassets.com/dba6e6a924cc9b008981fd59850202db3dbdf5d3cc31579f4a405987c4498eea/igor-suhorukov/pg_vexec"
---

# pg_vexec

**Faster analytics on standard PostgreSQL 19.**

pg_vexec is an extension that speeds up analytical queries by processing
rows in batches. Run reports directly on your existing tables and keep the
SQL, drivers, and tools your team already knows.

[Try it with Docker](#quick-start-with-docker) ·
[Install on PostgreSQL 19](#use-an-existing-postgresql-19-server)

In a local ClickBench comparison on a warm 10-million-row Parquet file,
PostgreSQL with pg_vexec and `vexec_parquet` ran all 43 queries in **2.17 s**.
ClickHouse Local took **2.56 s** on the same file, a **1.18×** speedup for
pg_vexec with 16 physical cores available to each engine.
[Benchmark results and setup](#benchmark-totals)
