---
repo: "yuuch/pg_yaap"
name: "pg_yaap"
description: "Blazing-fast OLAP for vanilla PostgreSQL"
readmeQualityOk: true
url: "https://github.com/yuuch/pg_yaap"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["database-internals", "htap", "olap-engine", "postgresql", "postgresql-extension", "query-engine", "query-execution", "query-optimizer", "simd", "vectorized-execution"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 122
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-05-22T01:23:39Z"
lastCommitAt: "2026-12-27T16:44:26Z"
lastReleaseAt: "2026-12-17T06:28:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 59
maintainers: ["yuuch"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c96d1490ed6aa4c4fe1a1bd952ecae2aaf3dc3a54cb33495ca8f46bde9cc37a/yuuch/pg_yaap"
---

# pg_yaap

  An independent query optimizer and multi-process
  vectorized execution engine for PostgreSQL.

## Overview

pg_yaap is a high-performance OLAP query engine built around PostgreSQL's native multi-process architecture.

**Keep your data. Keep your database. Accelerate your analytics.**

- **No ETL** — analyze existing PostgreSQL data directly.
- **No Columnar Replicas** — no additional analytical copies to maintain.
- **No Storage Changes** — retain native PostgreSQL heap tables.
- **No Separate Database** — analytics within PostgreSQL.
- **No PostgreSQL Fork** — deploy as an extension.

Just PostgreSQL, with a modern analytical query engine.

## Quick Start

### Try with Docker

Multi-architecture Docker images are available in two variants: `:latest` (PostgreSQL 18, `pg_yaap`, `pg_duckdb`, `tpcgen-cli`, and TPC-H / TPC-DS runners) and `:slim` (pure PostgreSQL 18 + `pg_yaap`):

```bash
# Run a one-shot 3-way TPC-H comparison (use `tpcds` for TPC-DS)
docker run --rm --shm-size=2g \
  ghcr.io/yuuch/pg_yaap:latest tpch --sf 1

# Or run a lightweight PostgreSQL 18 + pg_yaap server
docker run -d --name pg_yaap --shm-size=2g -p 5432:5432 \
  ghcr.io/yuuch/pg_yaap:slim
```
