---
repo: "trickle-labs/pg-trickle"
name: "pg-trickle"
description: "A PostgreSQL 18+ extension for streaming tables with incremental view maintenance, powered by differential dataflow in Rust."
readmeQualityOk: true
url: "https://github.com/trickle-labs/pg-trickle"
homepage: "https://trickle-labs.github.io/pg-trickle/"
language: "Rust"
languages: ["Rust", "PLpgSQL"]
languagePcts: [47, 42]
topics: ["dvm", "extension", "ivm", "materialized-views", "postgresql", "streaming"]
stars: 159
forks: 7
openIssues: 135
closedIssues: 317
watchers: 6
contributors: 4
recentReleases: 7
createdAt: "2026-02-23T15:03:41Z"
lastCommitAt: "2026-12-30T11:03:21Z"
lastReleaseAt: "2026-12-25T15:10:07Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 93
undervaluedScore: 41
maintainers: ["grove", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2fca058324d4322e6abdf997deb7fcc069e558a96e6f34b4346f44a07bcaaf0/trickle-labs/pg-trickle"
discussionCount: 9
---

# pg_trickle

> **Pre-1.0 Notice:** pg_trickle is under active development and has not yet reached a stable 1.0 release. The core feature set is extensive and thoroughly tested, but APIs and configuration options may still change between minor versions. See [ROADMAP.md](https://github.com/trickle-labs/pg-trickle/blob/HEAD/ROADMAP.md) for the planned path to 1.0.

> For a plain-language description of the problem pg_trickle solves, the differential dataflow approach, and the hybrid CDC architecture, read **[ESSENCE.md](https://github.com/trickle-labs/pg-trickle/blob/HEAD/ESSENCE.md)**.

## Stream Tables for PostgreSQL 18

pg_trickle brings declarative, automatically-refreshing materialized views to PostgreSQL, inspired by the [DBSP](https://arxiv.org/abs/2203.16684) differential dataflow framework ([comparison](https://github.com/trickle-labs/pg-trickle/blob/HEAD/docs/research/DBSP_COMPARISON.md)). Define a SQL query and a schedule; the extension handles the rest.
