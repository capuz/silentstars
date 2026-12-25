---
repo: "musivum/tessera"
name: "tessera"
description: "Batch executor for PostgreSQL"
readmeQualityOk: true
url: "https://github.com/musivum/tessera"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [59, 27]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-02T14:27:26Z"
lastCommitAt: "2026-12-25T03:55:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 48
maintainers: ["darthunix"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea5f268b8228f24df5c62b56195d53c528e5851bb6ac348c2cceaf6cdb912e3d/musivum/tessera"
---

# Tessera

Tessera is a batch executor for PostgreSQL, built as extensions. It
runs analytical queries over your heap tables and Parquet files in
batches of 64 rows, inside a stock server.

**Status:** under active development, not ready for production.
PostgreSQL 18, 19 and master, on Linux x86-64 and macOS arm64.

- **Faster, without a fork.** Filters, aggregates and hash joins over
  heap tables run 1.5 to 5 times faster than PostgreSQL's own
  executor, 3 times typically. No patch and no copy of the data: four
  modules load into an unmodified server. Vector kernels, which work
  on several values in one instruction, use NEON on ARM, and AVX2 on
  x86-64 where the processor has it.
- **Partitions pruned as the query runs.** Like PostgreSQL, by the
  query's parameters and subqueries; unlike it, also by the keys a
  hash join has built, so the join reads only the partitions those
  keys can match
  ([partition pruning](https://github.com/musivum/tessera/blob/HEAD/openspec/specs/partition-pruning/spec.md)).
- **Cold data in Parquet.** `COPY ... TO ... (FORMAT parquet)` writes a
  table or an old partition to a Parquet file, in parallel.
