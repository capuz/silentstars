---
repo: "omatheusmesmo/Qlawkus"
name: "Qlawkus"
description: "Autonomous Personal Engineering Agent built with Quarkus LangChain4j"
readmeQualityOk: true
url: "https://github.com/omatheusmesmo/Qlawkus"
homepage: "http://qlawkus.omatheusmesmo.dev/"
language: "Java"
languages: ["Java"]
languagePcts: [91]
stars: 9
forks: 1
openIssues: 62
closedIssues: 226
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-19T20:09:59Z"
lastCommitAt: "2026-11-30T11:36:34Z"
lastReleaseAt: "2026-06-15T02:07:04Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 58
maintainers: ["omatheusmesmo", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/29a50dd758676e6ac9f466e3a3405e9b52563f5befcb07cc98725879f2b118a7/omatheusmesmo/Qlawkus"
---

# Qlawkus

> Autonomous Personal Engineering Agent built with Quarkus LangChain4j

A single-user, production-ready autonomous agent with dynamic cognition, triple memory, procedural memory (skills), Google Workspace integration, multi-provider messaging (Discord, Telegram) with voice in/out, and a composable platform: a manifest decides which capabilities are built in, and a server-rendered control-plane UI drives onboarding, memory/skill management, live configuration, and job scheduling.

---

## Quick Start

### Try it with Docker (no clone, no `.env`)

```bash
docker run -d --name qlawkus -p 8742:8080 -v qlawkus-data:/home/default \
  ghcr.io/omatheusmesmo/qlawkus:latest-native
docker logs qlawkus 2>&1 | sed -n 's/.*setup token \([A-Za-z0-9_-]*\).*/\1/p'
```
