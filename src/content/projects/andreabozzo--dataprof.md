---
repo: "AndreaBozzo/dataprof"
name: "dataprof"
description: "Quality gates for data pipelines"
readmeQualityOk: true
url: "https://github.com/AndreaBozzo/dataprof"
homepage: "https://andreabozzo.github.io/dataprof/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [68, 31]
topics: ["rust", "data-quality", "python", "data-engineering", "csv", "json", "apache-arrow", "data-profiling", "pandas", "polars"]
stars: 35
forks: 33
openIssues: 81
closedIssues: 585
watchers: 0
contributors: 29
recentReleases: 0
createdAt: "2025-09-02T08:40:14Z"
lastCommitAt: "2026-12-26T20:37:50Z"
lastReleaseAt: "2025-09-20T11:15:59Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 70
maintainers: ["AndreaBozzo", "dependabot[bot]", "tondad80-dev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1048933441/ac95f16f-ca86-4f5b-b7b6-f46fdbf26bb8"
discussionCount: 7
---

[Website](https://andreabozzo.github.io/dataprof/) · [Getting started](https://github.com/AndreaBozzo/dataprof/blob/HEAD/docs/guides/getting-started.md) · [Python API](https://github.com/AndreaBozzo/dataprof/blob/HEAD/docs/python/README.md) · [Rust guide](https://github.com/AndreaBozzo/dataprof/blob/HEAD/docs/rust/README.md) · [Release notes](https://github.com/AndreaBozzo/dataprof/blob/HEAD/docs/release-notes.md)

dataprof profiles CSV, JSON, JSONL, Parquet, DataFrames and Arrow tables in one call: types, nulls, distributions, patterns, and quality dimensions that name the columns behind them. Then it gates your pipeline on what it found, including changes from a saved baseline. A check the evidence cannot decide, such as one on an estimated count or, by default, over rows that were not read, is reported as undecided, never as passed. A Rust library with a Python package on top; local profiling needs no server, account or network access.

## Install

```bash
pip install dataprof
# or with uv (activate .venv or run via `uv run python`):
# uv venv && uv pip install dataprof
```
