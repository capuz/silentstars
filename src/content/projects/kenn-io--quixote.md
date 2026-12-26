---
repo: "kenn-io/quixote"
name: "quixote"
description: "C++20 query engine for Apache Arrow and Parquet with SQL, Python, ADBC, and C++ APIs"
readmeQualityOk: true
url: "https://github.com/kenn-io/quixote"
homepage: "https://quixote.sh"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [66, 32]
topics: ["apache-arrow", "cpp20", "olap", "parquet", "python", "query-engine", "simd", "vectorized-execution", "adbc", "sql"]
stars: 38
forks: 5
openIssues: 14
closedIssues: 39
watchers: 0
contributors: 9
recentReleases: 4
createdAt: "2026-10-27T15:31:55Z"
lastCommitAt: "2026-12-26T20:47:00Z"
lastReleaseAt: "2026-12-16T14:52:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 46
maintainers: ["wesm"]
openGraphImageUrl: "https://opengraph.githubassets.com/12473bff2f95fcd55dd3fe4b15487ad3b1c0bfa6e1bce5984201f992a45eeb98/kenn-io/quixote"
---

**A query engine for Arrow data and Parquet files.**

Quixote is written in C++20, and you can call it from Python or C++. Build a
query by chaining methods such as `filter`, `join` and `group_by`, or by writing
SQL. Quixote runs it on as many threads as you give it, and also ships an ADBC
driver.

> **Alpha software.** Quixote is an alpha release (`0.5.1`), and its APIs will
> change.

## What you can do

- **Pass Arrow data in and out.** Quixote reads Arrow arrays and streams
  through the Arrow C Data Interface and hands results back the same way, so
  PyArrow, Polars and other Arrow libraries can exchange data with it without
  copying. It handles numbers, decimals, text, bytes, dates, times, timestamps
  and booleans, and struct, list and map columns of them
  ([all types](https://quixote.sh/semantics/#values-and-reductions)).
- **Read and write Parquet directly.** The reader and writer don't need
  Arrow C++. Scans skip row groups and pages that a filter rules out.
- **Query with SQL or ADBC.** Call `qe.sql()` or `qe.execute()` for
  PostgreSQL-style queries, views, in-memory tables and `COPY ...
