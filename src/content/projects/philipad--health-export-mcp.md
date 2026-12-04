---
repo: "PhilipAD/health-export-mcp"
name: "health-export-mcp"
description: "Open-source Apple Health MCP server for the MetricBridge iOS app: 194 metrics, 21 tools (19 read-only), 23 prompts. Zero deps, local stdio, no account. Query your own Apple Health from Claude, Cursor and any MCP agent."
readmeQualityOk: true
url: "https://github.com/PhilipAD/health-export-mcp"
homepage: "https://www.healthexport.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ai-agents", "apple-health", "chatgpt", "claude", "cursor", "health-data", "healthkit", "hrv", "llm", "mcp"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-06-27T13:54:56Z"
lastCommitAt: "2026-12-04T20:26:01Z"
lastReleaseAt: "2026-10-13T08:45:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 60
maintainers: ["PhilipAD", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1282233189/585ea3de-4609-40d4-a039-30dc05b10b76"
---

# health-export-mcp

**An MCP server for your own Apple Health data.** 194 metrics, 21 tools (19 read-only, plus two that log events to their own file) and 23 prompts over local stdio, with zero dependencies, no account and no server of ours in the path. Your agent gets JSON with units, date ranges and coverage, and answers from your numbers.

Docs and per-client config: **[healthexport.dev/mcp](https://www.healthexport.dev/mcp/)** · agents can run the setup from **[SKILL.md](https://www.healthexport.dev/SKILL.md)** · privacy: the server reads a local file and makes no network requests, so your health data never reaches us or a cloud AI through it.

## Install: one command

```bash
claude mcp add health-export -- npx -y health-export-mcp
```
