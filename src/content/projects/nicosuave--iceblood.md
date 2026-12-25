---
repo: "nicosuave/iceblood"
name: "iceblood"
description: "An Iceberg native analytics engine written in Blood"
readmeQualityOk: true
url: "https://github.com/nicosuave/iceblood"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-23T05:19:34Z"
lastCommitAt: "2026-12-25T03:56:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["nicosuave"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1508156987/a8073db9-109d-4903-9b45-0456875ff4e5"
---

# <img src="https://raw.githubusercontent.com/nicosuave/iceblood/HEAD/assets/icon-128.png" alt="" width="44" align="top"> iceblood

An analytical SQL query engine for Apache Iceberg tables on object storage, written in pure [Blood](https://blood-lang.org).

The SQL parser, planner, execution engine, Parquet/ORC/Avro readers, Iceberg implementation, object storage clients, and TLS stack are all written in Blood with zero C, C++, or Rust dependencies.

## Benchmarks

### Local Parquet: TPC-H SF100

Total time of the 22 queries, warm, on an Apple M5 Pro laptop with 18 threads and 64 GB (600M lineitem rows, 24.3 GB of Parquet; iceblood 1ffc6b3f, 2026-12-24; lower is better):

Versions: iceblood 1ffc6b3f, Quixote 0.5.1 (main, aed2abd9), Polars 2.2.0, DuckDB 2.0.1 · [Methodology](https://github.com/nicosuave/iceblood/blob/HEAD/docs/benchmarks/methodology.md#local-parquet-laptop)
