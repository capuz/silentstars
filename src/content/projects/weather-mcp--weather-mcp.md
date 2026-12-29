---
repo: "weather-mcp/weather-mcp"
name: "weather-mcp"
description: "Free, open-source MCP server giving AI assistants 21 weather tools with no API keys and no signup: global forecasts, official alerts, radar, air quality, marine, lightning, rivers, wildfires, aviation, space and farm weather, climate trends, and history back to 1940. Built on NOAA, Open-Meteo and other public data."
readmeQualityOk: true
url: "https://github.com/weather-mcp/weather-mcp"
homepage: "https://www.npmjs.com/package/@dangahagan/weather-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["mcp-server", "weather", "weather-api", "ai-tools", "claude-code", "mcp", "noaa", "typescript", "weather-data", "air-quality"]
stars: 67
forks: 14
openIssues: 0
closedIssues: 20
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-11-04T16:54:20Z"
lastCommitAt: "2026-12-29T17:41:57Z"
lastReleaseAt: "2025-11-07T21:10:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 55
maintainers: ["dgahagan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1089674484/50c8f6e8-9186-4559-ae43-618aa63b3659"
discussionCount: 1
---

# Weather MCP Server

**Give your AI assistant real weather data — 21 tools, zero API keys, zero signup, zero cost.**

Weather MCP is a [Model Context Protocol](https://modelcontextprotocol.io) server that connects AI assistants (Claude, Cursor, Cline, Zed, and any other MCP client) to live weather data: forecasts, current conditions, alerts, air quality, marine conditions, lightning, radar, rivers, wildfires, aviation weather, and 85+ years of historical weather. It's built entirely on free public data sources, among them NOAA, Open-Meteo and the national weather services of many countries, so there is nothing to sign up for and no key to paste in. [All sources](https://github.com/weather-mcp/weather-mcp/blob/HEAD/docs/DATA_SOURCES.md). (A few optional keys unlock extras — see [Optional API keys](#optional-api-keys) — but no tool ever requires one.)

> **This is not an official warning service.** Do not rely on it as your sole source for safety-critical decisions: always consult official warnings and forecasts. If an answer has no warning banner, or a section is missing, that is never an all-clear.

```bash
claude mcp add weather -- npx -y @dangahagan/weather-mcp@latest
```
