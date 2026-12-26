---
repo: "pineforge-4pass/pineforge-backtest-mcp"
name: "pineforge-backtest-mcp"
description: "Offline MCP server: an AI agent transpiles PineScript v6 → C++ and runs deterministic, TradingView-parity backtests locally (transpile, backtest, parameter grid, Binance OHLCV, Pine coverage lookup). One Docker container, no API key; code & data stay on your machine."
readmeQualityOk: true
url: "https://github.com/pineforge-4pass/pineforge-backtest-mcp"
homepage: "https://www.npmjs.com/package/@pineforge/backtest-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [79]
topics: ["ai-agents", "algorithmic-trading", "algotrading", "backtesting", "cpp", "deterministic", "docker", "mcp", "mcp-server", "model-context-protocol"]
stars: 12
forks: 2
openIssues: 5
closedIssues: 15
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-06T20:36:06Z"
lastCommitAt: "2026-12-26T20:48:18Z"
lastReleaseAt: "2026-06-08T00:35:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 56
maintainers: ["luisleo526", "github-actions[bot]", "pineforge-app[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f391d7ba21f2ac58c7d4ac483cc422b7a266110b14bb8f1f67d87fea69c9e58/pineforge-4pass/pineforge-backtest-mcp"
---

# `@pineforge/backtest-mcp`

Self-contained stdio MCP server: an AI agent writes PineScript v6, and the
bundled `pineforge-release` image transpiles it to C++ and backtests it against
an OHLCV CSV (your own, of any market, or one fetched from Binance's public API) — all in one
container, in-process. **Fully local** — the image bundles the
[`pineforge-codegen`](https://github.com/pineforge-4pass/pineforge-codegen-oss)
transpiler, so Pine → C++ → backtest run with no host Docker daemon. **No API
key.** Your strategy source and CSVs never leave the machine; only the Binance
tools, and `check_tradingview_parity` when you pass no bars, make outbound requests
(public endpoints).
