---
repo: "amirsalarsafaei/sqlc-pgx-monitoring"
name: "sqlc-pgx-monitoring"
description: "A database monitoring/metrics library for pgx and sqlc. Trace, log and monitor your sqlc query performance using OpenTelemetry"
readmeQualityOk: true
url: "https://github.com/amirsalarsafaei/sqlc-pgx-monitoring"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 90
forks: 10
openIssues: 1
closedIssues: 5
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-10-26T08:11:29Z"
lastCommitAt: "2026-12-20T09:39:05Z"
lastReleaseAt: "2025-05-26T17:07:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 29
maintainers: ["amirsalarsafaei", "bupd"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e7ffd3b12ae019395d8ad3f9cfc986c4beb1aeba041017456b7b5d16f6f6f86/amirsalarsafaei/sqlc-pgx-monitoring"
discussionCount: 0
---

# sqlc-pgx-monitoring

Find out whether a slow request spent its time running SQL or waiting for a PostgreSQL connection. Add OpenTelemetry metrics and spans and structured `slog` logs to pgx v5 without changing your queries or generated sqlc code.

- **Find slow queries.** Break down latency by sqlc query name and distinguish cancellations and deadlines from database errors.
- **Spot pool contention.** Compare query latency with connection-acquire latency, and check how many connections are in use and how often acquires have to wait.
- **Inspect failures.** Follow spans for queries, batches and their individual statements, prepares, `COPY FROM`, connects, and pool acquires. Inspect SQL and errors in structured logs.

## Quick start

```sh
go get github.com/amirsalarsafaei/sqlc-pgx-monitoring@latest
```

Attach `dbtracer` before opening the pool. Optionally register `poolstatus` afterward to collect `pgxpool.Stat()` metrics.
