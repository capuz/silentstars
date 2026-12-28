---
repo: "tejhq/tej-bazaar"
name: "tej-bazaar"
description: "End-of-day NSE and BSE stock data for India: OHLCV since 2010, split and bonus adjusted prices, corporate actions, delivery %. Parquet files and a free API."
readmeQualityOk: true
url: "https://github.com/tejhq/tej-bazaar"
homepage: "https://tejhq.dev"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["backtesting", "bhavcopy", "bse", "bse-stock-data", "historical-data", "india", "market-data", "nse", "nse-india", "nse-stock-data"]
stars: 8
forks: 5
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-07T01:34:01Z"
lastCommitAt: "2026-12-28T07:56:51Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 71
maintainers: ["Amansingh-afk", "jay-tau", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/00affd3eaef9779405c7b8f5b32f9d69876c77e48bd4a5b82c640cf0c062fe93/tejhq/tej-bazaar"
---

# tej-bazaar

> Free, open EOD data for Indian stock markets, NSE and BSE. Built from official exchange Bhavcopy. Published as partitioned Parquet on HuggingFace.

Part of the [TejHQ](https://github.com/tejhq) ecosystem.

> **Status:** NSE 2010 to today and BSE 2024-07-08 to today, live. A three-job GitHub Actions cron runs at 18:30 IST on trading days, with a 21:30 IST retry, and each run sweeps the last seven days so a late or missed run heals itself: `prices` folds the day into the year rollup and publishes to R2 and [`tejhq/indian-markets`](https://huggingface.co/datasets/tejhq/indian-markets); `derived` rebuilds corporate actions, symbol history, adjusted prices, metrics and the liquidity universe from full history; `delivery` adds NSE and BSE delivery quantity and delivery %. The first two jobs also pre-render the JSON that `api.tejhq.dev` serves at the edge. See [ROADMAP.md](https://github.com/tejhq/tej-bazaar/blob/HEAD/ROADMAP.md).

---

## What is this?

**tej-bazaar** ingests end-of-day OHLCV data for NSE and BSE listed instruments straight from the exchanges' official Bhavcopy, normalizes it, and publishes it as partitioned Parquet on HuggingFace.
