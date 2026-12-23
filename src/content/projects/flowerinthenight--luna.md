---
repo: "flowerinthenight/luna"
name: "luna"
description: "In-memory OLAP SQL server for object storage data."
readmeQualityOk: true
url: "https://github.com/flowerinthenight/luna"
homepage: "https://github.com/flowerinthenight/luna/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["apache-arrow", "columnar-storage", "duckdb", "in-memory-database", "rust", "sql", "olap", "cache"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-09-09T05:28:00Z"
lastCommitAt: "2026-12-23T10:46:18Z"
lastReleaseAt: "2025-09-25T13:29:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 45
maintainers: ["flowerinthenight"]
openGraphImageUrl: "https://opengraph.githubassets.com/9782f08c2a0bd745e9b680aa2ba0135e23451a9a1a4d22f23caad4e5169729a7/flowerinthenight/luna"
---

> **Caution**
>
> **Alpha-level software.** Development is actively ongoing. API will most likely change.

## Overview

**Luna** is an **in-memory**, columnar (OLAP) SQL server for object storage data. Built on [DuckDB](https://duckdb.org/) and [Apache Arrow](https://arrow.apache.org/), it supports  several data sources ([S3](https://aws.amazon.com/s3/), [GCS](https://cloud.google.com/storage?hl=en), [Azure Blob Storage](https://azure.microsoft.com/en-us/products/storage/blobs), local filesystem, etc.), and various data types (CSV, JSON, Parquet, Iceberg, Excel, etc.). It's in-memory by default but it supports spilling to disk for larger-than-memory workloads.

> **Note**
>
> - Luna's development is supported (and funded) by [Alphaus, Inc.](https://www.alphaus.cloud/en/) as it's also being used internally.
> - At the moment, Luna is tested (and expected) to run on a single machine, although support for distributed clusters is part of the goal in the (near) future.

Available client libraries:

* [`luna-go`](https://github.com/flowerinthenight/luna-go/) - SQL driver for Go
