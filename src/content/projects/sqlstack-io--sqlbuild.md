---
repo: "sqlstack-io/sqlbuild"
name: "sqlbuild"
description: "SQL transformation framework with custom compile-time checks, end-to-end testing and safe renames that keep your table history."
readmeQualityOk: true
url: "https://github.com/sqlstack-io/sqlbuild"
homepage: "https://sqlbuild.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [72]
topics: ["analytics-engineering", "bigquery", "cli", "data-engineering", "data-testing", "data-transformation", "data-warehouse", "databricks", "duckdb", "elt"]
stars: 52
forks: 4
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-03T15:39:11Z"
lastCommitAt: "2026-12-01T08:53:15Z"
lastReleaseAt: "2026-05-14T19:32:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 42
maintainers: ["kvlonge", "chio-labs-delivery[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/be5a706255bbe0a8e43fe3a958c3486b423b015a0774c8deab54467009fb1503/sqlstack-io/sqlbuild"
---

Change your warehouse as often as your code. SQLBuild brings compile-time checks, end-to-end tests
and safe renames to your SQL, so change stops being risky. It is a free, open-source framework for
SQL and Python data pipelines, and it keeps its state in append-only tables in your own warehouse:
no external state database, no manifest files and no paid tier.

Its compiler and planner run in Rust. Warehouse execution and extensions use Python.

Move an incremental model to a new folder and name with `sqb mv`, and `sqb plan` migrates its table
instead of rebuilding it.

## Quick start

```bash
pip install sqlbuild
sqb playground waffle-shop
cd waffle-shop
sqb plan
sqb build
sqb test
```

The playground runs on local DuckDB, with no warehouse credentials.
