---
repo: "tusharchou/local-data-platform"
name: "local-data-platform"
description: "python library for iceberg lake house on your local"
readmeQualityOk: true
url: "https://github.com/tusharchou/local-data-platform"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 14
forks: 10
openIssues: 1
closedIssues: 46
watchers: 2
contributors: 11
recentReleases: 6
createdAt: "2024-08-20T06:10:20Z"
lastCommitAt: "2026-12-08T18:01:21Z"
lastReleaseAt: "2026-12-07T11:07:40Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 84
maintainers: ["tusharchou", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d413f05a425266497d7c7f171b825af7c638ef07a88c6340c4f4d0408a7aa884/tusharchou/local-data-platform"
---

# Local Data Platform

**local-data-platform** (`ldp`) is a Python library for running an Apache Iceberg lakehouse on your
laptop, and for taking the same pipelines to a shared catalog and object storage when you need to.
You describe a dataset in a JSON config, and `ldp` loads it into an Iceberg table, runs data quality
checks before the write, and lets you query the table with DuckDB SQL and read earlier snapshots.
The default setup needs no server and no cloud account.

It's for learning how a lakehouse works, for building and testing pipelines locally before you pay
for cloud infrastructure, and for giving agents and notebooks safe, reproducible access to the
tables you build.
