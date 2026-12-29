---
repo: "bububa/polymarket-client"
name: "polymarket-client"
description: "polymarket golang sdk support clob/v2"
readmeQualityOk: true
url: "https://github.com/bububa/polymarket-client"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 9
forks: 4
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-25T07:17:56Z"
lastCommitAt: "2026-12-29T13:39:39Z"
lastReleaseAt: "2026-04-30T16:11:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 60
maintainers: ["bububa", "dependabot[bot]", "c1ngular"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1220674907/1b6848f6-8f28-4d02-85d1-10ff9802c157"
---

# polymarket-client

> Go SDK for [Polymarket](https://polymarket.com) Predictions and Perps.

[Predictions migration notes](https://github.com/bububa/polymarket-client/blob/HEAD/docs/predictions-migration-2026-12-27.md) cover the breaking changes from v1.4.0. Fee schedules now come from `gamma.Market.FeeSchedule` or `clob.ClobMarketInfo.FeeDetails`. Track stream continuity with `Sequence()` and poll Relayer transactions by `TransactionID`.

## Features

- **CLOB v2 & Protocol V2** — market data, Exchange V3 domain `"3"` signing, V2 positions, order management, wallet-wide order queries/cancels, session keys, rewards, builder APIs
- **WebSocket & PolyBolt support** — `clob/ws` (live order book, beta v2 endpoints, `level`, 24h proactive lifetime rotation, stale detection) and `clob/ws/polybolt` (authenticated crypto/equity/TWAP prices, `market_status`, close-code-aware reconnect)
- **CLOB authentication** — public (no auth), L1 (EIP-712 signatures), L2 (API key + passphrase + HMAC), and readonly API keys
- **Predictions APIs** — CLOB, Data API v2 (all 22 `/v2/*` endpoints), Gamma, Combos RFQ, Relayer, Bridge
- **Perps** —…
