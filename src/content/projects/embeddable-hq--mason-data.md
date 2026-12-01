---
repo: "embeddable-hq/mason-data"
name: "mason-data"
description: "Open source postgres read-replica, powered by columnar storage"
readmeQualityOk: true
url: "https://github.com/embeddable-hq/mason-data"
homepage: "https://masondata.ai/?src=readme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["analytics", "business-intelligence", "embedded-analytics", "postgres", "postgresql", "postgresql-database"]
stars: 85
forks: 3
openIssues: 65
closedIssues: 706
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-10-27T16:28:01Z"
lastCommitAt: "2026-12-01T09:07:57Z"
lastReleaseAt: "2026-11-11T08:47:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 40
maintainers: ["tagspace"]
openGraphImageUrl: "https://opengraph.githubassets.com/a05000e9332159c42dc24468bbfaf8f713ac744c2519bcfe9a3b7b5d5939af06/embeddable-hq/mason-data"
---

# Mason

A drop-in replacement for your Postgres read replica. Same SQL. Same answers. Seconds, not minutes.

- **Lightweight:** Mason is a single Node.js process you can run anywhere.
- **Works like a read replica:** Choose which tables and columns to sync from your Postgres database, and how each stays in sync: on demand, polling or logical replication. Mason makes them available to query from any Postgres client.
- **Exceptionally fast:** Mason rewrites your Postgres queries to run on [DuckDB](https://github.com/duckdb/duckdb)'s columnar engine, in the form DuckDB runs fastest. Analytical queries (`COUNT`, `SUM`, `GROUP BY`, etc.) over large tables run [significantly faster](#speed) than on Postgres.
- **Same SQL, same answers:** Mason is built from the ground up [to match Postgres syntax and behaviour](#compatibility), so you can confidently point your existing SQL queries at Mason, without needing to port them to another SQL dialect (where subtle differences change your results).
