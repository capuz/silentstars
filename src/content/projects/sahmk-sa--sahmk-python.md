---
repo: "sahmk-sa/sahmk-python"
name: "sahmk-python"
description: "Official Python SDK for SAHMK — Saudi market data, financials, and real-time market APIs."
readmeQualityOk: true
url: "https://github.com/sahmk-sa/sahmk-python"
homepage: "https://sahmk.sa/developers/docs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["api", "finance", "fintech", "market-data", "python", "saudi-arabia", "sdk", "stocks", "tadawul", "websocket"]
stars: 26
forks: 6
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-02-11T18:02:26Z"
lastCommitAt: "2026-12-07T12:33:46Z"
lastReleaseAt: "2026-04-18T14:41:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 42
maintainers: ["sahmk-developers"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ae3f0d8313f5ce9a12b476e06bb48c1e8587eaddd8e0202b611ecc2c2edf59a/sahmk-sa/sahmk-python"
---

# SAHMK Python SDK

> **Official distribution:** GitHub (`sahmk-sa/sahmk-python`) and PyPI (`sahmk`) only. Do not install from third-party forks.

Official Python SDK for [Sahmk](https://sahmk.sa/developers) — Saudi market data and richer market workflows for developers.

Use one client for live Tadawul quotes, market-level insights, company/fundamental data, financials, events, and historical series.

## Features

- **Real-time quotes** for every company listed on TASI and Nomu
- **Batch quotes** for up to 50 symbols per request
- **Historical and intraday OHLCV** (`1min`, `5min`, `15min`, `30min`, `60min`, `1d`, `1w`, `1mo`; plan-limited)
- **Market overview** with index scoping (`TASI`/`NOMU`)
- **Market depth** order book snapshots (entitlement-gated)
- **Live trades** recent prints, per-session recovery with cursor paging, and real-time tape (Pro+)
- **Company directory** endpoint for symbol discovery
- **Company/fundamental** data (plan-dependent fields)
- **Financials, dividends, and events** endpoints (by plan)
- **WebSocket streaming** for quotes, depth, and trades (Pro+/entitled)
- **Portfolios**: create, record transactions, reconcile holdings, and read P&L and…
