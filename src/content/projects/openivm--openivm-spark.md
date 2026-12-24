---
repo: "openivm/openivm-spark"
name: "openivm-spark"
description: "OpenIVM Spark Extension"
readmeQualityOk: true
url: "https://github.com/openivm/openivm-spark"
homepage: "https://openivm.org"
language: "Scala"
languages: ["Scala"]
languagePcts: [94]
topics: ["apache-spark", "delta-lake", "incremental-view-maintenance"]
stars: 11
forks: 1
openIssues: 37
closedIssues: 164
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-16T03:36:06Z"
lastCommitAt: "2026-12-24T11:34:37Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 56
maintainers: ["ila", "mdrakiburrahman"]
openGraphImageUrl: "https://opengraph.githubassets.com/16e7d925d133685a0479c676539ceae7523a06cfc5370429578134b4d5a31de5/openivm/openivm-spark"
---

Incremental materialized view maintenance for Spark SQL and Delta Lake.

OpenIVM for Spark is a Spark SQL extension that compiles and applies
incremental maintenance plans for materialized views. Spark executes the
resulting SQL against Delta Lake; OpenIVM and LPTS compile the plans in a
separate DuckDB process. The default interception mode captures changes without
requiring Delta Change Data Feed (CDF); CDF is also available as an alternative.

> **Status:** Under active development.

## Contents

- [Getting started](#getting-started)
- [Architecture](#architecture)
- [Documentation](#documentation)
- [Development](#development)
- [Ecosystem and benchmarks](#ecosystem-and-benchmarks)
- [License and marks](#license-and-marks)

## Getting started

| Target | Spark | Delta Lake | Scala | Java |
| --- | --- | --- | --- | --- |
| `spark-3.5` | 3.5.1 | 3.2.0 | 2.12.17 | 17 |
| `spark-4.1` | 4.1.0 | 4.2.0 | 2.13.17 | 21 |
