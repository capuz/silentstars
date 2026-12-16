---
repo: "ajaymuppuri/metrics-platform"
name: "metrics-platform"
description: "A Platform to register metrics and expose an API for this."
readmeQualityOk: true
url: "https://github.com/ajaymuppuri/metrics-platform"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 5
forks: 0
openIssues: 4
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-07T13:53:38Z"
lastCommitAt: "2026-12-16T14:43:08Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 51
maintainers: ["claude", "ajaymuppuri"]
openGraphImageUrl: "https://opengraph.githubassets.com/e219805cd48660e96158dbfe1ba33ff2f85d443a7274f2e48aa4dd78be8096f3/ajaymuppuri/metrics-platform"
---

# metrics-platform

A platform to register metrics and expose an API for them. It runs fully on your laptop: a synthetic SaaS data generator, a DuckLake lake on DuckDB, dbt models orchestrated by Dagster, MetricFlow metric definitions, a Metrics API, and an MCP server so Claude can answer questions like "what is my daily NR revenue?".

See [docs/DESIGN.md](https://github.com/ajaymuppuri/metrics-platform/blob/HEAD/docs/DESIGN.md) for the architecture and [docs/ROADMAP.md](https://github.com/ajaymuppuri/metrics-platform/blob/HEAD/docs/ROADMAP.md) for the build plan.

Working on the repo (people or AI agents): start with [AGENTS.md](https://github.com/ajaymuppuri/metrics-platform/blob/HEAD/AGENTS.md) for the rules and [docs/STRUCTURE.md](https://github.com/ajaymuppuri/metrics-platform/blob/HEAD/docs/STRUCTURE.md) for where everything lives. Each dbt layer folder has a README documenting its transformation and every config it uses; [dbt/README.md](https://github.com/ajaymuppuri/metrics-platform/blob/HEAD/dbt/README.md) covers project settings.

## Quick start

You need macOS with Apple's command-line tools, which provide `git` and `make`:
