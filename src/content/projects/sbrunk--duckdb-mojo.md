---
repo: "sbrunk/duckdb.mojo"
name: "duckdb.mojo"
description: "Mojo Bindings for DuckDB: queries, UDFs, extensions and portable GPU compute."
readmeQualityOk: true
url: "https://github.com/sbrunk/duckdb.mojo"
language: "Mojo"
languages: ["Mojo"]
languagePcts: [89]
topics: ["duckdb", "mojo"]
stars: 32
forks: 1
openIssues: 4
closedIssues: 6
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2024-06-24T07:09:15Z"
lastCommitAt: "2026-12-29T11:14:22Z"
lastReleaseAt: "2026-12-22T21:41:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 56
maintainers: ["sbrunk"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e6dfc35cd714bdac790671e6a1d4a8def3beb5ad10cf6d549dc5145101695f5/sbrunk/duckdb.mojo"
---

# duckdb.mojo

Query [DuckDB](https://duckdb.org/) from [Mojo](https://mojolang.org/), with optional GPU acceleration.

Use duckdb.mojo to:

1. Query DuckDB from Mojo, decode results into Mojo types, and register
   scalar, aggregate and table functions written in Mojo.
2. Write DuckDB extensions in Mojo that load with `LOAD`.
3. Accelerate queries with Mojo kernels, including SIMD functions and GPU
   execution without CUDA.

Prebuilt extensions need DuckDB 2.0.1. GPU KNN also needs a supported GPU.

`duckdb.mojo` requires Mojo 1.3.0 and DuckDB 2.0.1 on Linux (x86_64,
aarch64) or macOS (Apple silicon).

## Try the demo extensions

The demo extensions only need DuckDB. GPU KNN also needs a supported GPU.

Two extensions are available at [duckdb.brunk.io](https://duckdb.brunk.io):
`demo_mojo` and `mojo_gpu_knn`. Both use version 0.2.0 and support DuckDB 2.0.1
on `linux_amd64` and `osx_arm64`.

#### Hello world

Register the repository once, then install `demo_mojo` and run a small query:

```sql
CREATE EXTENSION REPOSITORY duckdb.brunk.io;
INSTALL AND LOAD demo_mojo FROM duckdb.brunk.io;
SELECT mojo_add_numbers(40, 2);  -- 42
```
