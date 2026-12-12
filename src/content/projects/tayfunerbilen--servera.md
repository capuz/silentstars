---
repo: "tayfunerbilen/servera"
name: "servera"
description: "Self-hosted, Railway-like platform: deploy apps and databases on your own servers"
readmeQualityOk: true
url: "https://github.com/tayfunerbilen/servera"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [55, 31]
topics: ["deployment", "devops", "docker", "golang", "heroku-alternative", "mcp", "paas", "postgresql", "railway-alternative", "self-hosted"]
stars: 49
forks: 10
openIssues: 14
closedIssues: 26
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-12-07T18:31:26Z"
lastCommitAt: "2026-12-12T18:43:05Z"
lastReleaseAt: "2026-12-11T21:59:15Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 41
maintainers: ["tayfunerbilen", "merttopuz", "fmkoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/99b8b85b5c36bad84d301ff830c5adfe6f267df9393870b18b2f1341fe5b7090/tayfunerbilen/servera"
---

# Servera

**An open-source, self-hosted platform for deploying apps, databases and domains with a
Railway-like experience, on servers you control.**

> **Status: public preview.** Servera runs real projects, but it is young: expect rough edges,
> read the [upgrade notes](https://github.com/tayfunerbilen/servera/blob/HEAD/CHANGELOG.md) before upgrading, and keep off-site backups on. Issues and
> pull requests are very welcome.

## Why

Usage-based PaaS pricing is great until it isn't. Most of a growing bill pays for memory held by
idle containers and for traffic, while the same workload fits on one dedicated server for a flat
monthly price. Servera keeps the experience (push to deploy, one-click databases, domains with
automatic TLS, variables, logs, a clean dashboard) and drops the per-minute meter.
