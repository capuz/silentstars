---
repo: "ulanpy/nuspace"
name: "nuspace"
description: "A web tool for NU students."
readmeQualityOk: true
url: "https://github.com/ulanpy/nuspace"
homepage: "https://nuspace.kz"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [50, 46]
topics: ["campus", "nazarbayev-university", "student-life", "nu"]
stars: 34
forks: 15
openIssues: 5
closedIssues: 112
watchers: 1
contributors: 18
recentReleases: 3
createdAt: "2025-03-15T20:07:19Z"
lastCommitAt: "2026-12-24T12:35:38Z"
lastReleaseAt: "2026-12-24T12:36:41Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 98
undervaluedScore: 71
maintainers: ["ulanpy", "sagyzdop", "bukaska"]
openGraphImageUrl: "https://opengraph.githubassets.com/77004553e77c31b5d8417d9620271528116bc29e1bfffef2e9ab11cd9a39d017/ulanpy/nuspace"
---

# Nuspace
  
  **An open-source web platform for Nazarbayev University students.**

  Build your semester schedule, explore courses and grade statistics, track degree requirements, and discover campus resources.

  [nuspace.kz](https://nuspace.kz)

## Tech Stack

### Backend

### Frontend

### DevOps & Infrastructure

## Local development

Requires Git and Docker with Compose v2.

```bash
git clone https://github.com/ulanpy/nuspace.git
cd nuspace/infra
cp .env.example .env
```

Edit `.env` in `infra/` before starting. Use a development Telegram bot token (from
[@BotFather](https://t.me/botfather)) and development-only application secrets.
With `MOCK_KEYCLOAK=True` and `USE_GCS_EMULATOR=True`, Keycloak and GCP values
marked as `secret` can remain placeholders. Set `GEMINI_API_KEY` for optional local
Gemini features and Grafana credentials if you enable monitoring.

```bash
docker compose up --build
```
