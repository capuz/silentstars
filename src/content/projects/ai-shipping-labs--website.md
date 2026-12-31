---
repo: "AI-Shipping-Labs/website"
name: "website"
description: "AI Shipping Labs website"
readmeQualityOk: true
url: "https://github.com/AI-Shipping-Labs/website"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 14
forks: 10
openIssues: 179
closedIssues: 1823
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-18T18:32:53Z"
lastCommitAt: "2026-12-31T11:22:59Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 95
undervaluedScore: 70
maintainers: ["alexeygrigorev"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb158b87b0cde927f622fd3213f9e89f55db8e82310737bb4edc988f217ce640/AI-Shipping-Labs/website"
---

# AI Shipping Labs

Django-based community platform for [aishippinglabs.com](https://aishippinglabs.com).

This README is the contributor quick start. [`_docs/README.md`](https://github.com/AI-Shipping-Labs/website/blob/HEAD/_docs/README.md) maps every canonical document; agents must also follow [`AGENTS.md`](https://github.com/AI-Shipping-Labs/website/blob/HEAD/AGENTS.md).

## Prerequisites

- Python 3.13+ (`requires-python` in `pyproject.toml`)
- [uv](https://docs.astral.sh/uv/) for package management
- Node.js 24 and npm (the pinned Tailwind 3.4.17 build is lockfile-driven)

## Setup

```bash
make setup
```

This runs `scripts/setup.sh` which:
1. Creates `.env` from `.env.example` (edit it with your credentials)
2. Installs Python dependencies (`uv sync`)
3. Clones `AI-Shipping-Labs/content` into `_content-repo/`
4. Runs database migrations
5. Seeds local sample data and test users (`seed_data`)
6. Registers content sources and syncs content from the local clone

## Running

```bash
make run
```

Visit http://localhost:8000
