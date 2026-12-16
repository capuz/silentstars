---
repo: "tayfunerbilen/servera"
name: "servera"
description: "Self-hosted, Railway-like platform: deploy apps and databases on your own servers"
readmeQualityOk: true
url: "https://github.com/tayfunerbilen/servera"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [53, 35]
topics: ["deployment", "devops", "docker", "golang", "heroku-alternative", "mcp", "paas", "postgresql", "railway-alternative", "self-hosted"]
stars: 56
forks: 14
openIssues: 21
closedIssues: 52
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-12-07T18:31:26Z"
lastCommitAt: "2026-12-16T01:07:57Z"
lastReleaseAt: "2026-12-11T21:59:15Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 41
maintainers: ["tayfunerbilen", "fmkoc", "merttopuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/a942cfa4345baef3b659444e92abbff1d0ff8c5b40ecc690ec19bb07c259c692/tayfunerbilen/servera"
discussionCount: 1
---

# Servera

**An open-source, self-hosted platform for deploying apps, databases and domains with a
Railway-like experience, on servers you control.**

[Documentation](https://docs.servera.build) · [Install](https://docs.servera.build/guides/installation) ·
[Roadmap](https://github.com/tayfunerbilen/servera/blob/HEAD/docs/ROADMAP.md) · [Changelog](https://github.com/tayfunerbilen/servera/blob/HEAD/CHANGELOG.md) · [Discussions](https://github.com/tayfunerbilen/servera/discussions)

> **Status: public preview.** Servera runs real projects, but it is young: expect rough edges,
> read the [upgrade notes](https://github.com/tayfunerbilen/servera/blob/HEAD/CHANGELOG.md) before upgrading, and keep off-site backups on. Issues and
> pull requests are very welcome.

## Why

Usage-based PaaS pricing is great until it isn't. Most of a growing bill pays for memory held by
idle containers and for traffic, while the same workload fits on one dedicated server for a flat
monthly price. Servera keeps the experience (push to deploy, one-click databases, domains with
automatic TLS, variables, logs, a clean dashboard) and drops the per-minute meter.
