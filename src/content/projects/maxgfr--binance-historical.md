---
repo: "maxgfr/binance-historical"
name: "binance-historical"
description: "Download historical Binance candles as JSON, CSV or JSON Lines, from the command line or TypeScript. Spot and futures, no API key."
readmeQualityOk: true
url: "https://github.com/maxgfr/binance-historical"
homepage: "https://binance-historical.maxgfr.fr/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["binance", "cryptocurrency", "binance-api", "kline", "data", "typescript", "nodejs", "node", "javascript", "historical-data"]
stars: 47
forks: 6
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2022-03-06T16:56:14Z"
lastCommitAt: "2026-12-29T14:36:38Z"
lastReleaseAt: "2022-03-07T18:38:00Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 58
maintainers: ["maxgfr", "semantic-release-bot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfc133031fb63cbe75e89e212208e39e687e09b2fb67fa81608a7224125e0c4e/maxgfr/binance-historical"
fundingLinks: ["GITHUB:https://github.com/maxgfr"]
---

# binance-historical

Download historical Binance candles as JSON, CSV or JSON Lines, from a CLI or TypeScript.
Supports Spot, USDⓈ-M futures and COIN-M futures, multiple symbols, bounded-memory
exports and recovery after interruption. Public market data requires no API key.

Prefer a browser? The [web app](https://binance-historical.maxgfr.fr) explores the same
candles on a chart and downloads the same files, with nothing to install.

Use the [agent skill](#agent-skill) from any skills-compatible agent to request
downloads in natural language.

## Install

```sh
npm install -g binance-historical
# or
brew install maxgfr/tap/binance-historical
```

Standalone macOS, Linux and Windows binaries are available in
[releases](https://github.com/maxgfr/binance-historical/releases).
Node.js 20+ is required for the npm package. To use unreleased changes locally:

```sh
pnpm install --frozen-lockfile
pnpm run build
node build/index.js describe --json
```

## CLI

```sh
binance-historical download --pair BTCUSDT --interval 1h \
  --start 2024-01-01 --end 2024-02-01 --output ./data --format csv
```
