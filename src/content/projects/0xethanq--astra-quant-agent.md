---
repo: "0xethanq/astra-quant-agent"
name: "astra-quant-agent"
description: "Self-hosted trading terminal for OKX perpetuals. Follow signals through AI review, risk checks and execution on a live, read-only dashboard."
readmeQualityOk: true
url: "https://github.com/0xethanq/astra-quant-agent"
homepage: "https://okx.astraquant.top"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["quantitative-trading", "algorithmic-trading", "llm", "risk-management", "trading-bot", "okx", "fastapi", "vue3", "ai-agent", "backtesting"]
stars: 436
forks: 123
openIssues: 0
closedIssues: 18
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-08-30T14:34:10Z"
lastCommitAt: "2026-12-29T13:48:21Z"
lastReleaseAt: "2026-09-03T17:53:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 29
maintainers: ["0xethanq"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a4c76b92236277e0ca179674bed652183d8eab8c682f49d9fbee19961472102/0xethanq/astra-quant-agent"
---

# AstraQuant

**Follow a trade from the first signal to the final fill.**

A self-hosted terminal for OKX perpetuals. Define the setup and risk limits, let AI review candidates, and inspect what reached the exchange.

[Open the live dashboard](https://okx.astraquant.top/) · [Read AI decisions](https://okx.astraquant.top/decisions) · [Deployment guide](https://okx.astraquant.top/docs) · [简体中文](https://github.com/0xethanq/astra-quant-agent/blob/HEAD/README.zh-CN.md)

---

## Inspect a trade without an API key

Pick a contract in [AI decisions](https://okx.astraquant.top/decisions). Note the time and direction, then check the [trade ledger](https://okx.astraquant.top/ledger) for fills and fees. The public views are read-only. [Explore Gate and Binance](https://astraquant.top/en/) for other venues.

How can a trade gain 3.20 USDT before costs and lose 0.15 after settlement? [Reconcile one trade in two minutes](https://github.com/0xethanq/astra-quant-agent/blob/HEAD/backend/docs/TRADE_CHECK.md) using a worked example. No account or installation needed.
