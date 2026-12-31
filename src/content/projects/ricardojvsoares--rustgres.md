---
repo: "ricardojvsoares/Rustgres"
name: "Rustgres"
description: "A calmer place for PostgreSQL. A small web SQL editor in a 4 MB Docker image. Edit rows, browse history, draw table diagrams. Rust + Svelte."
readmeQualityOk: true
url: "https://github.com/ricardojvsoares/Rustgres"
homepage: "https://ricardojvsoares.github.io/Rustgres/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [56, 32]
topics: ["axum", "database-ui", "developer-tools", "docker", "postgres", "postgresql", "postgresql-client", "rust", "self-hosted", "sql-client"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-12-22T00:08:28Z"
lastCommitAt: "2026-12-31T11:25:26Z"
lastReleaseAt: "2026-12-22T18:57:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 53
maintainers: ["ricardojvsoares", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1506355081/f609b717-2566-4da1-bde8-d4799a1ea90b"
discussionCount: 1
---

# A calmer place for PostgreSQL

Rustgres is a small PostgreSQL workspace that runs in one Docker image. Start
the container, open a browser, and work on your databases.

| 4.3 MB | 0.17 s | 277 KB | 7 MB |
|:---:|:---:|:---:|:---:|
| compressed image | from start to ready | first page load, with fonts | memory while reading 1,000,000 rows |

[How these are measured](#size-and-speed). CI fails if they grow past their limits.

[Quick start](#quick-start) · [Connecting](#connecting-to-your-databases) ·
[Using it](#using-rustgres) · [Shortcuts](#keyboard-shortcuts) ·
[Settings](#server-settings) · [Your data](#your-data) ·
[Security](#security-please-read) · [Development](#development)

## Why

I wanted a Postgres tool that opens at once and stays out of the way. DBeaver
and pgAdmin felt heavy and slow to me. Rustgres does less, and does it quickly.
