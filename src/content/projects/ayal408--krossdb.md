---
repo: "ayal408/krossdb"
name: "krossdb"
description: "Enterprise-grade, multi-database Python library: unified repository/Unit-of-Work interface over PostgreSQL/MySQL/SQLite, MongoDB, and Qdrant."
readmeQualityOk: true
url: "https://github.com/ayal408/krossdb"
homepage: "https://ayal408.github.io/krossdb/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-25T17:03:24Z"
lastCommitAt: "2026-12-13T18:15:53Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 52
maintainers: ["ayal408", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4738d94fd577f6c85a73222f5e87fe31f1228d29ac1086deb73ea17811d8040/ayal408/krossdb"
---

# krossdb

An enterprise-grade, multi-database Python library that provides a unified
interface and repository pattern over relational (PostgreSQL/MySQL/SQLite),
document (MongoDB), and vector (Qdrant) databases.

## Why

Most projects that touch more than one kind of database end up with
per-backend, ad-hoc data access code, inconsistent error handling, and no
shared story for retries, caching, multi-tenancy, or observability. krossdb
gives every backend the same repository/Unit-of-Work surface, the same
exception hierarchy, and the same resilience and observability behavior, so
application code depends on `krossdb`'s abstractions instead of a specific
driver.
