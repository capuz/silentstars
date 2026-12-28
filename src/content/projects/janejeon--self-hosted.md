---
repo: "JaneJeon/self-hosted"
name: "self-hosted"
description: "Self-hosted services on docker compose, managed as code"
readmeQualityOk: true
url: "https://github.com/JaneJeon/self-hosted"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [41, 37]
topics: ["docker", "docker-compose", "self-hosted"]
stars: 12
forks: 2
openIssues: 4
closedIssues: 35
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2021-01-29T02:04:24Z"
lastCommitAt: "2026-12-28T16:13:22Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 95
undervaluedScore: 70
maintainers: ["JaneJeon", "claude", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/137161cae74c019a1060293f254d71722da3857ad0b21048893e5724ffb1f96f/JaneJeon/self-hosted"
---

Self-hosted infrastructure on [Railway](https://railway.com), deployed via GitOps.

## Architecture

All services run on Railway in a single project. Each service has its own directory under `services/`. Existing services use `railway.json`; the messaging, eBay, gateway, identity services and private admin router use the `mcp` partial in `.railway/railway.ts`. See each service's directory for service-specific details.

### Services

| Service          | Image Base                         | Purpose                           | Schedule        |
| ---------------- | ---------------------------------- | --------------------------------- | --------------- |
| **mysql**        | `mysql:8.4`                        | Shared MySQL database             | Persistent      |
| **ghost**        | `ghost`                            | Blog (janejeon.blog)              | Persistent      |
| **uptime-kuma**  | `louislam/uptime-kuma:2-slim`      | Monitoring & status page          | Persistent      |
| **hoyolab-auto** | `ghcr.io/torikushiii/hoyolab-auto` | HoYoLab daily check-in            | Persistent      |
