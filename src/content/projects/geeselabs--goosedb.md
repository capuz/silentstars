---
repo: "GeeseLabs/goosedb"
name: "goosedb"
description: "Analytical SQL engine in Rust with native .goose columnar format and Apache Iceberg support"
readmeQualityOk: true
url: "https://github.com/GeeseLabs/goosedb"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["analytics", "apache-iceberg", "database", "olap", "parquet", "rust", "sql"]
stars: 100
forks: 7
openIssues: 10
closedIssues: 56
watchers: 0
contributors: 6
recentReleases: 2
createdAt: "2026-11-26T14:17:57Z"
lastCommitAt: "2026-12-22T12:52:07Z"
lastReleaseAt: "2026-12-04T21:32:53Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 34
maintainers: ["leiysky", "stamp-build[bot]", "chordra-ai[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473258805/d174d892-f6a9-4da0-95b6-32755e8406c3"
---

> **Warning**
>
> **Under Ultra-Fast Construction — Not Production-Ready Yet**
> GooseDB is evolving at an extremely fast pace. APIs, configuration schemas, storage formats, and cluster protocols may change without notice, and edge-case bugs are still being actively ironed out. Please use GooseDB for evaluation, benchmarking, and experimentation only — **do not deploy it to production workloads yet**.

GooseDB is an open-source analytical SQL engine written in Rust. Query Parquet, Apache Iceberg, JSONL, and CSV from a single binary or embedded inside Python, C11, or Rust — or scale the exact same SQL across an elastic cluster.

## 30-Second Local Experience

### Single Binary CLI & Embedded Console

Install `goose` from a [GitHub Release](https://github.com/GeeseLabs/GooseDB/releases) or build locally (`cargo build --locked --release -p goose-cli`), then query Parquet, CSV, JSONL, and Apache Iceberg with zero server setup:
