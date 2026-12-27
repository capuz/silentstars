---
repo: "sklinkert/at"
name: "at"
description: "Automated Trader (at). This is a framework for building trading bots."
readmeQualityOk: true
url: "https://github.com/sklinkert/at"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["trading", "trading-bot", "forex", "cryptocurrency", "crypto", "bitcoin", "golang", "go", "backtesting", "backtest"]
stars: 96
forks: 18
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2021-11-23T10:08:56Z"
lastCommitAt: "2026-12-27T10:38:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 46
maintainers: ["sklinkert", "mario4tier"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9472d5d4c14f268e50584272d5153039e5cbafa94694a8f02bbb15964146de8/sklinkert/at"
---

# Automated Trader (at)

A Go framework for building, backtesting, and running automated trading strategies for stocks, forex, and crypto.

You write the strategy. `at` feeds it with prices, executes its orders, and measures the result. The same strategy runs in a backtest, with simulated money, and against a real broker.

> **This is a framework, not a ready-made trading bot.** The bundled strategies are examples, not profitable systems.

**Contents:** [Quick start](#quick-start) · [Write your own strategy](#write-your-own-strategy) · [Backtest your own data](#backtest-your-own-data) · [Trade live](#trade-live) · [Project layout](#project-layout)

## Quick start

You need Go 1.26 or newer. No account and no download of price data: a small EUR/USD sample is included.

```sh
git clone https://github.com/sklinkert/at.git && cd at

# 1. Import the sample prices into ./data/EURUSD.db
IMPORT_HISTDATA_CSV_FILES="examples/sample-data/EURUSD-2021-01.csv" INSTRUMENT="EURUSD" \
  go run ./cmd/import-histdata

# 2. Backtest the RSI strategy
PRICE_DB_FILE="./data/EURUSD.db" INSTRUMENT="EURUSD" STRATEGY="rsi" CANDLE_DURATION="1m" \
YEAR_FROM=2021 YEAR_TO=2021 \
  go run ./cmd/backtesting
```
