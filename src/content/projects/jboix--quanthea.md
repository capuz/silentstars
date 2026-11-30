---
repo: "jboix/quanthea"
name: "quanthea"
description: "LLM dashboard generation from multiple data sources"
readmeQualityOk: true
url: "https://github.com/jboix/quanthea"
homepage: "https://quanthea.ch"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["alerts", "analytics", "dashboard", "llm", "metrics", "monitoring", "report"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-28T09:49:59Z"
lastCommitAt: "2026-11-30T14:13:01Z"
lastReleaseAt: "2026-10-07T21:00:28Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 58
maintainers: ["jboix", "dependabot[bot]", "semantic-release-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1392355375/0a7c7357-7809-48a8-9de3-5a6d8e9dafc1"
discussionCount: 0
---

A self-hosted app where you describe a dashboard in a chat and an agent builds it against your data
sources: Prometheus, Loki, InfluxDB, Postgres and TimescaleDB, MySQL, MariaDB, ClickHouse, Trino,
Elasticsearch, OpenSearch, Valkey, MongoDB and HTTP APIs. You refine it in the same thread and pin
the good ones. Pinned dashboards are versioned, searchable, and render without any model involved.

See it at [quanthea.ch](https://quanthea.ch): what it does, screenshots, and the
[user guide](https://quanthea.ch/docs/getting-started/).

## Try it

The demo runs on a Postgres and a Prometheus with an outdoor shop's last 60 days of sample data, an
incident yesterday included, and uses Gemini as the model. It needs [Bun](https://bun.sh), Docker
and a [Gemini API key](https://aistudio.google.com/apikey).

```sh
bun install
bun run env:up                     # the sample Postgres and Prometheus, in Docker
GEMINI_API_KEY=… bun run demo      # builds the app and starts it on port 3000
```
