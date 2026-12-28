---
repo: "KrishivAI/krishiv-engine"
name: "krishiv-engine"
description: "Spark alternative in Rust: run your PySpark and Spark SQL without the JVM. 10x faster than Spark on one machine. Embedded, Arrow-native, on PyPI and crates.io."
readmeQualityOk: true
url: "https://github.com/KrishivAI/krishiv-engine"
homepage: "https://krishiv.ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["apache-arrow", "data-engineering", "dataframe", "delta-lake", "iceberg", "lakehouse", "materialized-views", "mcp", "pyspark", "query-engine"]
stars: 54
forks: 4
openIssues: 48
closedIssues: 17
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-10-16T13:23:20Z"
lastCommitAt: "2026-12-28T10:40:41Z"
lastReleaseAt: "2026-12-14T00:08:16Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 83
undervaluedScore: 37
maintainers: ["techgopal"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1422194682/0280414c-f99c-4de6-9de3-4fe65c78eaea"
discussionCount: 0
---

**Krishiv** is an Apache Spark™ alternative written in Rust: run the PySpark and Spark SQL you already write without
the JVM, on a vectorized, Arrow-native engine. It runs in your own process or as a single-node server (`krishiv server`, Spark Connect), and on a cluster as the
next releases land, with one engine for batch, streaming and always-fresh views.

| | |
|---|---|
| **What** | A Spark-compatible engine in Rust. Your PySpark and Spark SQL run without the JVM: in your own process, or as a server over Spark Connect, with [known differences](https://github.com/KrishivAI/krishiv-engine/blob/HEAD/docs/concepts/compatibility.md). |
| **Why** | Spark needs the JVM even for jobs that fit on one machine. Krishiv keeps your code and runs it on a vectorized, Arrow-native core: 10× faster than Spark on TPC-H SF100 on one laptop ([method](#benchmarks)). |
| **How** | `pip install krishiv`, then run the PySpark you already have ([Quickstart](#quickstart)), or start `krishiv server` from a server-enabled CLI build (a release binary, or `cargo install krishiv-cli --features server`) and connect any Spark Connect client. |
