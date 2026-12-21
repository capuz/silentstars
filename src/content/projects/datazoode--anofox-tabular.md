---
repo: "DataZooDE/anofox-tabular"
name: "anofox-tabular"
description: "A duckdb extension which combines data quality and data preparation tools for tabular data."
readmeQualityOk: true
url: "https://github.com/DataZooDE/anofox-tabular"
homepage: "https://anofox.com"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [57, 42]
topics: ["anomaly-detection", "data-quality", "duckdb", "duckdb-extension", "phone-number", "postal", "vat-number", "currency", "money", "data-diffing"]
stars: 23
forks: 1
openIssues: 0
closedIssues: 47
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-10-11T10:14:47Z"
lastCommitAt: "2026-12-21T14:43:43Z"
lastReleaseAt: "2026-07-24T14:49:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 66
maintainers: ["jrosskopf"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a0d05677671fa8032f2741291e7b31579b7eecffa017effb8dc9b5d0d4059a0/DataZooDE/anofox-tabular"
---

**anofox-tabular** is an in-process DuckDB C++ extension with ~100 SQL functions across 11 modules
for validating master data, running data quality suites, detecting and masking PII, scoring
anomalies, diffing and profiling tables, and cleansing text with local CPU models. On DuckDB 2.0+,
the opt-in zero-keyword `'tabular'` PEG SQL dialect compiles declarative pipelines straight to
the same portable `anofox_tab_*` functions available on DuckDB 1.5.6.
