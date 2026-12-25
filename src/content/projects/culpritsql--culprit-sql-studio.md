---
repo: "culpritsql/culprit-sql-studio"
name: "culprit-sql-studio"
description: "Database root-cause diagnostics, 24/7 fleet collector, CLI & MCP server for SQL Server, PostgreSQL, TimescaleDB, YugabyteDB, MySQL, MariaDB, ClickHouse & SQLite."
readmeQualityOk: true
url: "https://github.com/culpritsql/culprit-sql-studio"
homepage: "https://culpritsql.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["mariadb", "mysql", "postgresql", "database-performance", "dba", "deadlock", "execution-plan", "mcp", "pg-stat-statements", "query-optimization"]
stars: 34
forks: 3
openIssues: 7
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-10-11T08:09:20Z"
lastCommitAt: "2026-12-25T03:54:43Z"
lastReleaseAt: "2026-10-13T09:00:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 40
maintainers: ["cristipufu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414100535/0567a0e7-c711-4039-8116-665aba2146b7"
---

A desktop app and CLI for database performance analysis on macOS, Linux and Windows.

Culprit brings query statistics, execution plans, waits and schema context into one workflow. It ranks findings by impact and connects each one to evidence, a suggested fix and verification steps. Use it from the desktop app, terminal or a coding agent.

## Get started

[Download the desktop app or standalone CLI](https://github.com/culpritsql/culprit-sql-studio/releases/latest). In the app, add a connection or open a SQLite file to see its dashboard.

From the terminal:

```sh
culprit conn add shop --env staging --url 'postgres://app@db.example.com:5432/shop'
culprit scan shop
culprit dashboard shop
```

Reopening a connection shows its saved report while a fresh scan runs in the background. The desktop app offers signed updates; update the standalone CLI with `culprit update`.

The browser demo uses included snapshots and needs no database connection. Install [Bun](https://bun.sh) and the [browser package build tools](https://github.com/culpritsql/culprit-sql-studio/blob/HEAD/packages/culprit-wasm/README.md) to enable the editor.
