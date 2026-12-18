---
repo: "martian56/raven-postgres"
name: "raven-postgres"
description: "A PostgreSQL client for the Raven language, written in pure Raven (v3 wire protocol over std/net)."
readmeQualityOk: true
url: "https://github.com/martian56/raven-postgres"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["client-library", "database", "database-driver", "postgresql", "raven", "raven-language", "sql"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-06-27T05:13:02Z"
lastCommitAt: "2026-12-18T05:39:51Z"
lastReleaseAt: "2026-12-15T23:48:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 36
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa4b418ee5378bb89bc9589d5f9f08111a5c331ba464da52735612d18e4a88c0/martian56/raven-postgres"
---

# raven-postgres

A pure-Raven PostgreSQL client for the
[Raven programming language](https://github.com/martian56/raven). It speaks
the PostgreSQL v3 frontend/backend protocol over `std/net`; applications do
not need `libpq`, a C compiler, or another native dependency.

> Status: **v0.1.0**, ready for initial use and tested end to end against
> PostgreSQL 16.9 and 17.5. See [Authentication and security](#authentication-and-security)
> before connecting outside a trusted development network.
