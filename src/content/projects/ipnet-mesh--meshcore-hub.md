---
repo: "ipnet-mesh/meshcore-hub"
name: "meshcore-hub"
description: "MeshCore Hub provides a complete solution for monitoring, collecting, and interacting with MeshCore mesh networks"
readmeQualityOk: true
url: "https://github.com/ipnet-mesh/meshcore-hub"
homepage: "https://ipnt.uk"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [76, 23]
topics: ["api", "claude-ai", "dashboard", "database", "distributed", "meshcore", "mqtt", "statistics", "ipswich", "suffolk"]
stars: 65
forks: 10
openIssues: 2
closedIssues: 47
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2025-12-02T21:52:34Z"
lastCommitAt: "2026-12-29T18:00:14Z"
lastReleaseAt: "2026-01-08T10:58:48Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 54
maintainers: ["jinglemansweep", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9bb448ddc43ff77100a342b9e1994041e155b4f3446befa0d95ba7f16d0a8b0/ipnet-mesh/meshcore-hub"
fundingLinks: ["GITHUB:https://github.com/jinglemansweep", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jinglemansweep"]
---

# MeshCore Hub

Python 3.13+ platform for managing and orchestrating MeshCore mesh networks.

> **Warning**
>
> **PostgreSQL-only since v0.19** — MeshCore Hub runs on PostgreSQL (bundled container by default; `docker compose up` is still zero-effort). SQLite support was removed in v0.19 and the in-place migration tool was removed in v0.20 — deployments still on SQLite must upgrade through v0.19 and migrate there first; see [docs/upgrading.md](https://github.com/ipnet-mesh/meshcore-hub/blob/HEAD/docs/upgrading.md) and [docs/database.md](https://github.com/ipnet-mesh/meshcore-hub/blob/HEAD/docs/database.md).

## Overview

MeshCore Hub provides a complete solution for monitoring, collecting, and interacting with MeshCore mesh networks. Data ingestion is handled by [meshcore-packet-capture](https://github.com/agessaman/meshcore-packet-capture), which observes MeshCore RF traffic and publishes decoded packets to MQTT. It consists of multiple components that work together:
