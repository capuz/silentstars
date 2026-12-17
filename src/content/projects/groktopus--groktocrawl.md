---
repo: "groktopus/groktocrawl"
name: "groktocrawl"
description: "Self-hosted, API-compatible Firecrawl alternative with Agent endpoint. MIT license. One docker compose up."
readmeQualityOk: true
url: "https://github.com/groktopus/groktocrawl"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 90
forks: 14
openIssues: 32
closedIssues: 275
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2026-05-21T06:33:34Z"
lastCommitAt: "2026-12-17T22:54:40Z"
lastReleaseAt: "2026-06-24T04:18:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 35
maintainers: ["magnus919", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1bca9abdaeb4d74a22799907c5561ed5f15117cb5e3c146362155763cd57b71/groktopus/groktocrawl"
discussionCount: 2
---

# GroktoCrawl

GroktoCrawl is a self-hosted, MIT-licensed web data platform compatible with the Firecrawl v2 API surface. It combines scraping, crawl and map jobs, search, structured extraction, browser automation, monitors, semantic retrieval, an autonomous research agent, and an MCP server in one Docker deployment.

It is designed as a local-first, observable, model-flexible foundation for organizations that want agentic research and web intelligence without surrendering control of their data, infrastructure, or model choices.

Research memory keeps full artifacts in Valkey and defaults to Qdrant for vector lookup. Deployments can explicitly mirror that index to PostgreSQL/pgvector and migrate it with the [research-memory storage runbook](https://github.com/groktopus/groktocrawl/blob/HEAD/docs/runbooks/research-memory-pgvector.md); the separate semantic page index also has a PostgreSQL-only mode after its own backfill. These modes are opt-in and do not change existing storage configuration by default.

## Start here

Choose your path. Both run the same Docker stack defined in `docker-compose.yml`; they differ in which services and credentials you configure.
