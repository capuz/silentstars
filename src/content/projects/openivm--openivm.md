---
repo: "openivm/openivm"
name: "openivm"
description: "Incremental View Maintenance on DuckDB"
readmeQualityOk: true
url: "https://github.com/openivm/openivm"
homepage: "https://openivm.org"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["data-pipelines", "incremental-computation", "materialized-views"]
stars: 74
forks: 8
openIssues: 42
closedIssues: 88
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-03-05T08:31:13Z"
lastCommitAt: "2026-12-01T11:54:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 41
maintainers: ["ila", "mdrakiburrahman"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0602e282a816d44632998d7014a1659e43b51b5feebeee78a2ca8c114e00862/openivm/openivm"
---

# OpenIVM

A DuckDB extension for **incremental view maintenance** (IVM). Create materialized views pipelines with standard SQL, then refresh them incrementally — without recomputing the entire query.

Based on the [OpenIVM paper](https://dl.acm.org/doi/10.1145/3626246.3654743) (SIGMOD 2024).

## Quick start

OpenIVM is currently under testing. We hope to release it as a community extension
by the end of 2026. [Issues and feature requests](https://github.com/ila/openivm/issues)
are welcome.

OpenIVM currently requires a source build with DuckDB v2.0.0. Follow the
[build and setup guide](https://github.com/openivm/openivm/blob/HEAD/docs/build/building.md) first; the built CLI already loads OpenIVM.
