---
repo: "weather-mcp/weather-mcp"
name: "weather-mcp"
description: "Free, open-source MCP server giving AI assistants 17 weather tools — a one-call weather summary plus forecasts, alerts, air quality, marine, radar, lightning, rivers, wildfires, and historical data back to 1940. Ask by city name or coordinates. Built on free public APIs (NOAA, Open-Meteo). No API keys, no signup."
readmeQualityOk: true
url: "https://github.com/weather-mcp/weather-mcp"
homepage: "https://www.npmjs.com/package/@dangahagan/weather-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["mcp-server", "weather", "weather-api", "free", "ai-tools", "claude-code", "mcp", "noaa", "typescript", "weather-data"]
stars: 61
forks: 12
openIssues: 1
closedIssues: 19
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-11-04T16:54:20Z"
lastCommitAt: "2026-12-04T04:39:25Z"
lastReleaseAt: "2025-11-07T21:10:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 55
maintainers: ["dgahagan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1089674484/96752bea-726f-488d-bf75-14ab9b7afa77"
discussionCount: 1
---

# Weather MCP Server

**Give your AI assistant real weather data — 19 tools, zero API keys, zero signup, zero cost.**

Weather MCP is a [Model Context Protocol](https://modelcontextprotocol.io) server that connects AI assistants (Claude, Cursor, Cline, Zed, and any other MCP client) to live weather data: forecasts, current conditions, alerts, air quality, marine conditions, lightning, radar, rivers, wildfires, aviation weather, and 85+ years of historical weather. It's built entirely on free public data sources — NOAA, the NOAA Aviation Weather Center, the NOAA Storm Prediction Center, the NOAA Climate Prediction Center, NOAA Tides & Currents (CO-OPS), the NOAA National Data Buoy Center, the US Drought Monitor, USDA NRCS SNOTEL, Open-Meteo, MET Norway, USGS, NIFC, NASA FIRMS, RainViewer, and Blitzortung.org — so there is nothing to sign up for and no key to paste in. (A few optional keys unlock extras — see [Optional API keys](#optional-api-keys) — but no tool ever requires one.)

```bash
claude mcp add weather -- npx -y @dangahagan/weather-mcp@latest
```

That's the whole install for Claude Code. For any other MCP client, add this to its MCP config:
