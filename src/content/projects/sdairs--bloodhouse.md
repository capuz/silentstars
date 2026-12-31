---
repo: "sdairs/bloodhouse"
name: "bloodhouse"
description: "A for-fun port of ClickHouse in 100% pure Blood."
readmeQualityOk: true
url: "https://github.com/sdairs/bloodhouse"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["blood", "blood-lang", "clickhouse"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-23T17:30:51Z"
lastCommitAt: "2026-12-30T11:02:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 34
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/562d7de9ee513afeda08b7462852b82efa83887a162bc4f57760f0d7174de816/sdairs/bloodhouse"
---

It is not a production database.

---

## How It Was Built

This project was built entirely by AI agents—**Neon** as the orchestrator in [Antigravity](https://antigravity.google), dispatching **DeepSeek** subagents via **OpenCode Go**.

The goal is simple: have fun with [Blood](https://github.com/anomalyco/blood), and see what's possible with smaller models without spending thousands on tokens (**$100/mo** Google AI Ultra + **$10/mo** OpenCode Go).

---

## Performance Results

Evaluated on the full **100,000,000-row ClickBench dataset** (`99,997,497` rows × 105 columns, 14.74 GB Parquet) against **Stock ClickHouse**, with standard `--release --opt 3 --lto thin` builds and **zero PGO**.
