---
repo: "djouallah/lakehouse_benchmark"
name: "lakehouse_benchmark"
description: "https://djouallah.github.io/lakehouse_benchmark/"
readmeQualityOk: true
url: "https://github.com/djouallah/lakehouse_benchmark"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 20
forks: 1
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-09-20T01:17:16Z"
lastCommitAt: "2026-12-27T15:28:50Z"
lastReleaseAt: "2026-10-21T23:54:01Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 50
maintainers: ["github-actions[bot]", "djouallah"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e1c2ef63be021f940f8f70ea926fcdc3611abd778e224b5a681ef2b14499a55/djouallah/lakehouse_benchmark"
---

## Small Data Benchmark
Most benchmarks are big data using big compute. Here we are testing small to medium data with small compute. The purpose is to stress test: spill to disk, bad join orders, being hard on engines. Adding more compute just hides the issues.

**[Interactive results →](https://djouallah.github.io/lakehouse_benchmark/)**

## In production

The In production tab is not a benchmark. It simulates a data engineer's job: once a day new AEMO files land, and each engine's dbt project folds them into its own Iceberg tables, which only grow. As in real life, each engine's SQL is tuned for that engine. The one fixed rule is that every engine writes with the same `merge` on the same key, so two runs that overlap cannot write a key twice: the one that loses the race is refused or merges again ([tested](https://github.com/djouallah/lakehouse_benchmark/blob/HEAD/LEARNING.md#two-writers-one-new-key)). Files processed is the indicator.

## Adding an engine

A candidate engine must pass all three; the `candidate engine` workflow checks them:
