---
repo: "DarkStussy/aiochlite"
name: "aiochlite"
description: "Lightweight asynchronous ClickHouse client for Python built on aiohttp."
readmeQualityOk: true
url: "https://github.com/DarkStussy/aiochlite"
homepage: "https://aiochlite.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["asyncio", "clickhouse", "aiohttp", "python", "clickhouse-client", "driver", "olap"]
stars: 7
forks: 0
openIssues: 16
closedIssues: 8
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-12-11T17:24:12Z"
lastCommitAt: "2026-12-29T05:33:31Z"
lastReleaseAt: "2026-08-14T21:18:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 79
undervaluedScore: 68
maintainers: ["DarkStussy", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7794e9553fc66810eac4ce239e28575864d6caed3a6aa95e664bc09e4b7cb2a/DarkStussy/aiochlite"
---

Run queries with `aiohttp`, read results as named rows or tuples, and insert
data from Python iterators. For large results, you can stream rows as they
arrive or write a Parquet file directly from the response.

- [Quickstart](#quickstart)
- [User guide](https://github.com/darkstussy/aiochlite/blob/main/docs/README.md)
- [Type conversion](https://github.com/darkstussy/aiochlite/blob/main/docs/types.md)
- [Benchmarks](#benchmarks)
- [Changelog](https://github.com/darkstussy/aiochlite/blob/main/CHANGELOG.md)

## Installation

aiochlite requires Python 3.12 or later. CI runs against ClickHouse 26.8 LTS
and checks compatibility with 25.8 LTS.

```bash
pip install aiochlite
```

The client uses `aiohttp` and, on Windows, `tzdata`. To install the optional
DNS and compression libraries that `aiohttp` supports, run
`pip install "aiochlite[aiohttp-speedups]"`. Row decoding runs in pure Python
with either installation.

## Quickstart

This example uses ClickHouse’s built-in `numbers()` function, so you can run
it without creating a table. Save it as `app.py` and run `python app.py` with
ClickHouse listening on `http://localhost:8123`.
