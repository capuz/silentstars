---
repo: "PostHog/hoglake"
name: "hoglake"
description: "Petabyte-scale open table format, an evolution of Ducklake and Iceberg"
readmeQualityOk: true
url: "https://github.com/PostHog/hoglake"
language: "Kotlin"
languages: ["Kotlin", "Python"]
languagePcts: [71, 20]
stars: 61
forks: 4
openIssues: 100
closedIssues: 114
watchers: 1
contributors: 40
recentReleases: 8
createdAt: "2026-09-11T00:15:34Z"
lastCommitAt: "2026-12-14T19:37:34Z"
lastReleaseAt: "2026-09-23T21:57:20Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 36
maintainers: ["jghoman", "benben", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1365097907/422756b5-990d-4d1a-9245-dfbe3acba38f"
---

# Hoglake — a lakehouse catalog as a service

Petabyte-scale open table format. Snapshots, schema evolution, data files and
statistics live as rows in Postgres; data lives as parquet in object storage.
The catalog is a **service** — clients speak a REST contract and never see the
metadata database.

**Contents:**
[What](#what) | [Quick start](#quick-start) | [Components](#components) | [Backends: PostgreSQL and Hoglite](#backends-postgresql-and-hoglite) | [How a commit works](#how-a-commit-works) | [Compared to DuckLake and Iceberg](#compared-to-ducklake-and-iceberg) | [Performance](#performance) | [Status](#status) | [Development](#development) | [Docs](#docs)
