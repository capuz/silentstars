---
repo: "future-agi/trajectdb"
name: "trajectdb"
description: "Petabyte-scale Rust database for AI agent trajectories, voice/multimodal telemetry, 2000-attr wide traces, cognitive memory, MCP, and RLVR/evals."
readmeQualityOk: true
url: "https://github.com/future-agi/trajectdb"
homepage: "https://future-agi.github.io/trajectdb/"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["ai-agents", "clickhouse", "database", "mcp", "multimodal", "observability", "opentelemetry", "postgresql", "rlvr", "rust"]
stars: 348
forks: 17
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 13
recentReleases: 4
createdAt: "2026-12-14T13:27:06Z"
lastCommitAt: "2026-12-29T11:27:12Z"
lastReleaseAt: "2026-12-29T09:16:07Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 24
maintainers: ["nik13"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0ca370874c4c173bd7356f95f8d33ab0e16a0607e4ba37102e66640a9d38382/future-agi/trajectdb"
---

**English** · [简体中文](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.zh-CN.md) · [日本語](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.ja.md) · [한국어](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.ko.md) · [Español](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.es.md) · [Français](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.fr.md) · [Deutsch](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.de.md) · [Português](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.pt-BR.md) · [हिन्दी](https://github.com/future-agi/trajectdb/blob/HEAD/i18n/README.hi.md)

**TrajectDB — the single-binary Rust database powered by ATQL (*Agent Trajectory Query Language*).**

Standard ANSI PostgreSQL & ClickHouse SQL natively extended with trajectory pattern matching (`TRAJECTORY`), execution forensics (`SHOW TREE`, `SHOW TIMELINE`, `DIFF TRAJECTORIES`, `REPLAY`, `ANALYZE CACHE`), hybrid BM25 + vector `RRF(...)`, and zero-ETL Parquet/Iceberg joins — running embedded, in the browser (`< 215 KiB` WASM), as one node, or on S3/GCS.
