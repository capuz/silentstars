---
repo: "pedieth/x402-weather-agent"
name: "x402-weather-agent"
description: "Pay-per-request weather briefings and Polymarket weather-market signals over x402, settled on Base and Celo. ERC-8004 registered agent."
readmeQualityOk: true
url: "https://github.com/pedieth/x402-weather-agent"
homepage: "https://x402-weather-agent.onrender.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["erc-8004", "micropayments", "base", "usdc", "weather", "ai-agent", "celo", "polymarket", "x402"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-28T12:01:19Z"
lastCommitAt: "2026-12-19T16:50:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 53
maintainers: ["pedieth", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1475532958/5974670a-ff2a-4801-954f-47b5b43345a7"
---

# x402 Weather Agent

An agent that pays per request for weather data over [x402](https://x402.org) - and serves weather and Polymarket temperature-market data to other agents.

**Free, no wallet needed** ([docs](https://github.com/pedieth/x402-weather-agent/blob/HEAD/docs/FREE-ROUTES.md)):
- **Settlement Checker** - for every Polymarket "Highest temperature" market (about 50 cities, discovered live): the station and rules it settles on, the observed max so far in the station's local day, brackets already ruled out, hours left, the favourite, data freshness and settlement risks. `GET /settlement/today`, `GET /settlement?city=London`, MCP `get_settlement_status`. Checked against 96 of 96 resolved METAR markets.
- **Any-city weather** - two-day forecast for any city name or lat/lon worldwide. `GET /weather?city=Lagos`, MCP `get_weather`.
- **Settlement alerts** - what changed since a time you give: brackets newly ruled out, a max 0.1 °C from a rounding boundary, stale or missing reports, the last hour of the local day. `GET /settlement/alerts?since=2026-12-19T09:00:00Z`, MCP `get_settlement_alerts`. Stateless.
