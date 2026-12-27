---
repo: "pgx-contrib/pgxotel"
name: "pgxotel"
description: "OpenTelemetry tracing instrumentation for pgx v5 — spans for queries, batches, prepared statements, COPY, and connections"
readmeQualityOk: true
url: "https://github.com/pgx-contrib/pgxotel"
homepage: "https://pkg.go.dev/github.com/pgx-contrib/pgxotel"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["opentelemetry", "pgx", "postgresql", "database", "golang", "instrumentation", "observability", "otel", "pgxpool", "tracing"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-03-03T05:08:02Z"
lastCommitAt: "2026-12-27T12:46:42Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 77
maintainers: ["ralch[bot]", "iamralch", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f07f4ac28fb22f144582dea228a36162945cfaf50d1a6dcc8415d354942f7904/pgx-contrib/pgxotel"
---

# pgxotel

OpenTelemetry tracing and metrics for [pgx v5](https://github.com/jackc/pgx).
Attach `QueryTracer` to any `pgx.ConnConfig` or `pgxpool.Config` to emit both
traces and query duration metrics, and call `RegisterPool` on a `*pgxpool.Pool`
to export connection pool metrics.

## Features

- Instruments all five pgx tracer interfaces: `QueryTracer`, `BatchTracer`,
  `ConnectTracer`, `PrepareTracer`, and `CopyFromTracer`
- Records `db.client.operation.duration` histograms on `Query`, `CopyFrom`, and
  `Batch` directly from `QueryTracer` (respecting filters and ignored errors)
- Exports standard OTel (`db.client.connection.*`) and extended `pgxpool.Stat`
  (`pgx.pool.*`) connection pool metrics via `RegisterPool`
- Low-cardinality span and operation names: extracts an explicit `-- name: Foo`
  comment or falls back to the first SQL keyword (`SELECT`, `INSERT`, …)
- Follows stable OpenTelemetry semantic conventions (`semconv/v1.40.0`):
  `db.system.name`, `db.namespace`, `db.operation.name`, `db.query.text`,
  `db.query.parameter.<n>`, `db.collection.name`, `db.response.status_code`,
  `error.type` (metrics only), `server.address`, `server.port`
- Sensitive attributes…
