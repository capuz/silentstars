---
repo: "LakeDive/bench"
name: "bench"
description: "Benchmarks that let AI agents and developers improve Trino and other query engines"
readmeQualityOk: true
url: "https://github.com/LakeDive/bench"
homepage: "https://bench.lakedive.org"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [49, 43]
topics: ["ai-agents", "apache-iceberg", "benchmark", "clickbench", "lakehouse", "performance", "query-engine", "tpc-ds", "tpc-h", "trino"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 34
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-29T23:43:07Z"
lastCommitAt: "2026-12-12T21:25:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 46
maintainers: ["shohamyamin"]
openGraphImageUrl: "https://opengraph.githubassets.com/6887a903924c218cd95067a835b716a6fa759bd8589ec2d6949c895014334f10/LakeDive/bench"
---

# LakeDive Bench (`lakedive-bench` / `ldbench`)

Open-source benchmarks for analytical query engines on **Apache Iceberg** and lakehouse tables: standard TPC-H, TPC-DS and
ClickBench workloads plus LakeDive's own recursive-query and access-control benchmarks, run against
any Trino build (releases, custom registry images, forks, branches, pull requests, or existing on-prem clusters),
with results checked against official answers, full resource telemetry, and an interactive React dashboard.
JMH micro-benchmarks from Trino's test sources can be compared between two builds the same way.

One of LakeDive's main goals is to make it easy for **AI coding agents to improve query engines**: an agent can
request a benchmark of its change, read the verified results and plan diffs, and iterate, all through the
[LakeDive MCP server](#built-for-ai-coding-agents).
