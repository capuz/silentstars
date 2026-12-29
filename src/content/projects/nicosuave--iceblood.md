---
repo: "nicosuave/iceblood"
name: "iceblood"
description: "An Iceberg native OLAP engine compatible with DuckDB SQL dialect written in Blood"
readmeQualityOk: true
url: "https://github.com/nicosuave/iceblood"
homepage: "https://iceblood.org"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["duckdb", "iceberg", "olap", "blood", "query-engine", "bm25", "fts", "ivf", "adbc", "data-lake"]
stars: 35
forks: 2
openIssues: 8
closedIssues: 13
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-23T05:19:34Z"
lastCommitAt: "2026-12-29T15:47:38Z"
lastReleaseAt: "2026-12-29T14:07:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 44
maintainers: ["nicosuave"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1508156987/a8073db9-109d-4903-9b45-0456875ff4e5"
---

# <img src="https://raw.githubusercontent.com/nicosuave/iceblood/HEAD/assets/icon-128.png" alt="" width="44" align="top"> iceblood

A fast, Iceberg-native analytical SQL engine, written in pure [Blood](https://blood-lang.org).

iceblood queries Apache Iceberg tables where they are, in S3, R2, GCS or Azure, with DuckDB's SQL dialect. On TPC-DS over the same Iceberg tables in R2, it is 3.2x faster than DuckDB cold and 13x warm. It has the lowest overall time in [all benchmarks below](#benchmarks), ahead of DuckDB, ClickHouse, Polars and DataFusion.

The whole stack is Blood: SQL parser, optimizer, vectorized execution, Parquet, ORC and Avro readers, Iceberg, object storage clients and TLS, in one binary with zero C, C++ or Rust dependencies.

## Quick start

```sh
brew install nicosuave/tap/iceblood
pip install iceblood
npm install iceblood
```

Homebrew covers macOS on Apple Silicon and Linux. The [Python](https://github.com/nicosuave/iceblood/blob/HEAD/docs/python.md) and [Node.js](https://github.com/nicosuave/iceblood/blob/HEAD/docs/node.md) packages contain the engine; `pip` also installs the `iceblood` command, and `npx iceblood` runs it.
