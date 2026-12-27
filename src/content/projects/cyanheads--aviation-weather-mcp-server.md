---
repo: "cyanheads/aviation-weather-mcp-server"
name: "aviation-weather-mcp-server"
description: "METARs, TAFs, PIREPs, domestic/international SIGMETs, CWAs, CONUS G-AIRMETs and Alaska AIRMETs from NWS AWC. STDIO or Streamable HTTP."
readmeQualityOk: true
url: "https://github.com/cyanheads/aviation-weather-mcp-server"
homepage: "https://www.npmjs.com/package/@cyanheads/aviation-weather-mcp-server"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "ai-tools", "aviation", "aviation-weather", "cyanheads", "mcp", "mcp-server", "metar", "model-context-protocol", "noaa"]
stars: 6
forks: 0
openIssues: 15
closedIssues: 79
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-05T02:34:40Z"
lastCommitAt: "2026-12-27T18:21:14Z"
lastReleaseAt: "2026-08-13T11:19:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 93
undervaluedScore: 50
maintainers: ["cyanheads"]
openGraphImageUrl: "https://opengraph.githubassets.com/27fa7600d10b68153e400857c6b96e11127bf1687e53efd27ae78424168015c6/cyanheads/aviation-weather-mcp-server"
fundingLinks: ["GITHUB:https://github.com/cyanheads", "BUY_ME_A_COFFEE:https://buymeacoffee.com/cyanheads"]
---

**Public Hosted Server:** [https://aviation-weather.caseyjhand.com/mcp](https://aviation-weather.caseyjhand.com/mcp)

---

## Overview

Look up stations and runways, compare observations with forecast bulletins, and check pilot reports and advisories along a route. Regional discussions cover gaps in terminal forecasts. NOAA GFS supplies model winds and temperatures aloft.

### Tools

| Tool | Description |
|:-----|:------------|
| `aviation_find_stations` | Resolve airports and weather stations by identifier, bounding box, or US state. Returns ICAO/IATA/FAA IDs, coordinates, elevation, available data types, and runway data on named lookups. |
| `aviation_get_metar` | Get current or historical observations for named airports, a bounding box, or a US state. Returns decoded conditions, flight category, and the raw METAR. |
| `aviation_get_taf` | Get current or historical terminal forecasts, including amendments and named-station issuance history. Compare decoded periods with each raw TAF. |
