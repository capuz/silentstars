---
repo: "Weatherender-foundation/Weatherender"
name: "Weatherender"
description: "Production-grade weather application with a Flask web UI, CLI tool and high-performance FastAPI api, featuring Redis caching, PostgreSQL persistence, and fully automated Docker/CI workflows. Also distributed as the weatherender PyPI package."
readmeQualityOk: true
url: "https://github.com/Weatherender-foundation/Weatherender"
homepage: "https://weather-7icc.onrender.com/"
language: "Python"
languages: ["Python"]
languagePcts: [66]
topics: ["docker-compose", "flask", "github-actions", "openapi", "postgresql", "prometheus", "pytest", "redis", "sqlalchemy", "render"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-24T08:30:45Z"
lastCommitAt: "2026-12-28T14:39:15Z"
lastReleaseAt: "2026-09-12T11:56:21Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 60
maintainers: ["LyapinAlexey", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/35df9d9a1ea610f38e59b1d3e274945c0a87b3d6dfe1faa474746238eec4ab65/Weatherender-foundation/Weatherender"
fundingLinks: ["CUSTOM:https://www.donationalerts.com/r/lyapinalexey"]
discussionCount: 3
---

# Weatherender

Production-grade weather application with a Flask web interface, a CLI tool, and a high-performance async FastAPI v2 API, built as a portfolio project demonstrating real-world engineering practices, has been developed by Alexey Lyapin.

## Live Demo

This project follows the OpenSSF Best Practices passing baseline

**[weather-7icc.onrender.com](https://weather-7icc.onrender.com)**

> **Infrastructure Note:** Hosted on the Render free tier. A scheduled job on an external cron-job service requests the lightweight, database-free `/api/ping` endpoint every 10 minutes to help keep the application active.

### Availability and Known Limitations

- **Cold Starts:** Despite the cron-ping system, occasional "cold starts" (30–50s delays) may still occur due to Render's internal container recycling or rare service interruptions.
- **Database Pauses:** The production storage operates on a free Supabase instance. If the database receives absolutely no client traffic for 7+ consecutive days, Supabase will automatically pause the project. If this occurs, feel free to open an issue to request a manual wake-up.
