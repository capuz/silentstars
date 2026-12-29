---
repo: "hugr-lab/mssql-extension"
name: "mssql-extension"
description: "DuckDB extension for Microsoft SQL Server (TDS + TLS), with catalog integration and pushdown."
readmeQualityOk: true
url: "https://github.com/hugr-lab/mssql-extension"
homepage: "https://hugr-lab.github.io"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["duckdb", "duckdb-extension", "hugr", "mssql", "sql", "sqlserver"]
stars: 140
forks: 11
openIssues: 8
closedIssues: 211
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2026-01-14T17:58:49Z"
lastCommitAt: "2026-12-29T17:37:25Z"
lastReleaseAt: "2026-01-27T22:02:59Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 43
maintainers: ["VGSML", "oluies"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dcc9117256c3139aa81d5bf3955e735404369d5608ee4d8bad73305ee13bfbe/hugr-lab/mssql-extension"
fundingLinks: ["GITHUB:https://github.com/hugr-lab"]
discussionCount: 18
---

# DuckDB MSSQL Extension

A DuckDB extension for connecting to Microsoft SQL Server databases using native TDS protocol - no ODBC, JDBC, or external drivers required.

### 📈 Community Extension Downloads

📊 **[Interactive chart](https://hugr-lab.github.io/mssql-extension/metrics/)** — queried live in your browser with DuckDB-Wasm.

> Regenerated weekly and served from GitHub Pages, so it stays current without a commit. Counts are a Cloudflare estimate of `INSTALL mssql FROM community` events, aggregated across DuckDB versions and platforms. Source: [DuckDB Community Extensions download metrics](https://duckdb.org/community_extensions/download_metrics).

> **Experimental**: This extension is under active development. APIs and behavior may change between releases. We welcome contributions, bug reports, and testing feedback!

## Documentation

**Full documentation lives at [hugr-lab.com/docs/mssql-extension](https://hugr-lab.com/docs/mssql-extension/)** —
connections and authentication (SQL, Azure AD / Entra ID, Kerberos, Windows SSPI),
catalog integration, query pushdown, bulk loading over BCP, DML, transactions,
the complete settings reference, and performance tuning.
