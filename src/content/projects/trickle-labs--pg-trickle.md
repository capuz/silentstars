---
repo: "trickle-labs/pg-trickle"
name: "pg-trickle"
description: "A PostgreSQL 18+ extension for streaming tables with incremental view maintenance, powered by differential dataflow in Rust."
readmeQualityOk: true
url: "https://github.com/trickle-labs/pg-trickle"
homepage: "https://trickle-labs.github.io/pg-trickle/"
language: "Rust"
languages: ["Rust", "PLpgSQL"]
languagePcts: [48, 44]
topics: ["dvm", "extension", "ivm", "materialized-views", "postgresql", "streaming"]
stars: 157
forks: 7
openIssues: 30
closedIssues: 289
watchers: 6
contributors: 4
recentReleases: 0
createdAt: "2026-02-23T15:03:41Z"
lastCommitAt: "2026-12-19T16:49:56Z"
lastReleaseAt: "2026-03-13T09:22:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 38
maintainers: ["grove", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/db8501c81dc251126765b02d9b398eff2d13667c141b3a4f8e8f8808f27add54/trickle-labs/pg-trickle"
discussionCount: 9
---

# pg_trickle

> **Pre-1.0 Notice:** pg_trickle is under active development and has not yet reached a stable 1.0 release. The core feature set is extensive and thoroughly tested, but APIs and configuration options may still change between minor versions. See [ROADMAP.md](https://github.com/trickle-labs/pg-trickle/blob/HEAD/ROADMAP.md) for the planned path to 1.0.

> For a plain-language description of the problem pg_trickle solves, the differential dataflow approach, and the hybrid CDC architecture, read **[ESSENCE.md](https://github.com/trickle-labs/pg-trickle/blob/HEAD/ESSENCE.md)**.

## Stream Tables for PostgreSQL 18

pg_trickle brings declarative, automatically-refreshing materialized views to PostgreSQL, inspired by the [DBSP](https://arxiv.org/abs/2203.16684) differential dataflow framework ([comparison](https://github.com/trickle-labs/pg-trickle/blob/HEAD/docs/research/DBSP_COMPARISON.md)). Define a SQL query and a schedule; the extension handles the rest.
