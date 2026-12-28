---
repo: "DataZooDE/anofox-visualization"
name: "anofox-visualization"
description: "Dashboards from plain DuckDB SQL: tag result columns with ::ROLE casts and each SELECT becomes a chart, KPI, table, map or input, drawn as SVG by ggplot-rs. Runs in the browser (DuckDB-Wasm), as a DuckDB extension, or as a locked server with login, row/column policies and exports."
readmeQualityOk: true
url: "https://github.com/DataZooDE/anofox-visualization"
homepage: "https://datazoode.github.io/anofox-visualization/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [60, 26]
topics: ["analytics", "business-intelligence", "charts", "dashboard", "data-visualization", "duckdb", "duckdb-extension", "duckdb-wasm", "ggplot2", "grammar-of-graphics"]
stars: 21
forks: 1
openIssues: 35
closedIssues: 667
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-07-13T14:07:22Z"
lastCommitAt: "2026-12-28T16:16:14Z"
lastReleaseAt: "2026-10-22T06:23:42Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 54
maintainers: ["sipemu", "jrosskopf", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d547980acd8751c8ae8479556bcac418a3dc4836f7a161da95100bb4081ef175/DataZooDE/anofox-visualization"
---

# Anofox Visualization — charts & dashboards for DuckDB, from SQL

You write ordinary DuckDB SQL and tag result columns with `::ROLE` casts. Each
annotated `SELECT` becomes a chart, a KPI, a table or an input, rendered to SVG
by [ggplot-rs](https://github.com/sipemu/ggplot-rs), a grammar-of-graphics
engine. There is no JavaScript charting library and no config file: the SQL is
the dashboard.

> **Important**
>
> Early development: expect bugs and breaking changes. Please report them on the
> [issues page](https://github.com/DataZooDE/anofox-visualization/issues).

```sql
SELECT week::XAXIS, channel::CATEGORY, sum(revenue)::BARCHART_STACKED, 'Revenue by channel'::TITLE
FROM sales GROUP BY ALL ORDER BY ALL;
```

**[▶ Try it in the browser](https://datazoode.github.io/anofox-visualization/app/)**: the
builder runs on DuckDB-Wasm, nothing to install.
