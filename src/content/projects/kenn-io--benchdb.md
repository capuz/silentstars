---
repo: "kenn-io/benchdb"
name: "benchdb"
description: "Continuous performance testing with comparable benchmark histories, fleet-aware trends, and CI regression reports"
readmeQualityOk: true
url: "https://github.com/kenn-io/benchdb"
homepage: "https://benchdb.io"
language: "Go"
languages: ["Go"]
languagePcts: [72]
topics: ["benchmarking", "continuous-benchmarking", "continuous-integration", "developer-tools", "performance-testing", "regression-testing"]
stars: 10
forks: 2
openIssues: 30
closedIssues: 91
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-08-27T14:21:01Z"
lastCommitAt: "2026-12-26T20:02:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 53
maintainers: ["renovate[bot]", "wesm", "mariusvniekerk"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d9e112f3ee7f239c2395a9069da89f74d9c1d9b0424b913c9a7c90b06710e45/kenn-io/benchdb"
---

# BenchDB

**A self-hosted server for benchmark results.**

Your benchmark harness writes JSON, the `benchdb` CLI uploads it, and BenchDB
keeps the history of each benchmark on each machine. The dashboard shows trends
and comparisons, and `benchdb ci report` tells a pull request whether it made a
benchmark slower.

BenchDB works with benchmarks in any language that can write JSON. It does not
run or schedule benchmarks.

## What you can do

- **Record results with full context.** Each result keeps the commit, the
  run, the machine, the unit, and the raw observations, so a number stays
  explainable later.
- **Track trends per machine.** Results that share a benchmark case, context,
  machine, and repository form one series, and the dashboard shows its trends
  and comparisons.
- **Catch regressions in CI.** Each new result is scored against its series'
  history and the matching baseline run; `benchdb ci report` tells a pull
  request whether it made a benchmark slower.
- **Benchmark any language.** Anything that can write JSON can submit
  results, and a failed upload reruns from the saved files without running
  the benchmark again.
