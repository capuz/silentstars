---
repo: "mazamaka/llm-latency-tracker"
name: "llm-latency-tracker"
description: "Regional AI API latency and uptime measurements. Open datasets, JSON API and MCP access; edge TTFB and inference TTFT reported separately."
readmeQualityOk: true
url: "https://github.com/mazamaka/llm-latency-tracker"
homepage: "https://llmlatency.dev"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai", "anthropic", "benchmark", "latency", "llm", "llms-txt", "mcp", "observability", "openai", "python"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-07-23T16:56:16Z"
lastCommitAt: "2026-12-07T10:35:07Z"
lastReleaseAt: "2026-10-10T08:03:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["mazamaka"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5cf7e472f3ce592f8d859aae5346fc587196da0c299236f64ef18736acfcf1e/mazamaka/llm-latency-tracker"
---

# 📊 LLM Latency Tracker

**Measure AI API latency and uptime across regions, and publish the results as open data.**

🌐 **[Live rankings](https://llmlatency.dev)** · **[JSON API](https://llmlatency.dev/api/rankings.json)** · **[MCP endpoint](https://llmlatency.dev/mcp)**

## ⚡ What it does

- 🌍 **Regional measurements** — compare provider response times and availability from distributed probe nodes.
- ⏱️ **Two probe types** — network time to first byte (TTFB) and optional inference time to first token (TTFT).
- 📈 **Open dataset** — daily rankings, historical snapshots and regional p50 / p95 statistics.
- 🤖 **Agent access** — JSON API, MCP, Markdown pages and an `llms.txt` index.
- 🗓️ **Model lifecycle** — a deprecation calendar with links to provider announcements.

## 🔧 Built for measurement

- **Python standard-library core** for edge probes; provider keys are needed for inference probes.
- **SQLite storage** and regional aggregation, with remote nodes shipping measurements to a central node.
- **Static publishing** for the website and JSON datasets.
- **CI checks** for tests and linting; published snapshots include their measurement date.
