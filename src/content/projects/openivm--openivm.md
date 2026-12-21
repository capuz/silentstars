---
repo: "openivm/openivm"
name: "openivm"
description: "Incremental View Maintenance on DuckDB, PostgreSQL and Apache Spark"
readmeQualityOk: true
url: "https://github.com/openivm/openivm"
homepage: "https://openivm.org"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["data-pipelines", "incremental-computation", "materialized-views", "apache-spark", "postgresql"]
stars: 151
forks: 11
openIssues: 32
closedIssues: 159
watchers: 3
contributors: 5
recentReleases: 2
createdAt: "2026-03-05T08:31:13Z"
lastCommitAt: "2026-12-21T19:47:56Z"
lastReleaseAt: "2026-12-21T16:58:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 41
maintainers: ["ila", "obelix74"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f87cfac77cb929574a4782b5a457327b1c2b10370bf992f75dd7256a9fa98f4/openivm/openivm"
---

# OpenIVM

A DuckDB extension for **incremental view maintenance** (IVM). Define materialized views in SQL, compose them into pipelines, and refresh supported queries incrementally.

Based on the [OpenIVM paper](https://dl.acm.org/doi/10.1145/3626246.3654743) (SIGMOD 2024).

## Quick start

OpenIVM [0.2.0](https://github.com/openivm/openivm/releases/tag/v0.2.0) is out, under the [MIT license](https://github.com/openivm/openivm/blob/HEAD/LICENSE). We have extensively tested and
[benchmarked](https://github.com/openivm/ivm-bench) it. We're still learning how OpenIVM behaves on production workloads, but if you’d like to try it on one of your pipelines and have any question or problem, feel free to email me at ilaria@cwi.nl. The next bug-fix release is planned for February 2027; in the meantime, [issues and feature requests](https://github.com/openivm/openivm/issues) are welcome.

Install and load OpenIVM in DuckDB v2.0.1.
You can also build OpenIVM yourself by following the [source build guide](https://github.com/openivm/openivm/blob/HEAD/docs/build/building.md).

```sql
INSTALL openivm FROM community;
LOAD openivm;
```

Run the following SQL in the DuckDB prompt.
