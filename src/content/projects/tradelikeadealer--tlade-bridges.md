---
repo: "tradelikeadealer/tlade-bridges"
name: "tlade-bridges"
description: "Community bridges for TLADe — bring your own data feed"
readmeQualityOk: true
url: "https://github.com/tradelikeadealer/tlade-bridges"
language: "C#"
languages: ["C#", "C++"]
languagePcts: [48, 23]
stars: 7
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-03-30T12:07:23Z"
lastCommitAt: "2026-12-08T13:41:15Z"
lastReleaseAt: "2026-09-13T16:17:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 52
maintainers: ["steraviola-source"]
openGraphImageUrl: "https://opengraph.githubassets.com/4406ca4f9b80654544afd9d12dbcefa753cd39f11489eacdeac781abc254cf2c/tradelikeadealer/tlade-bridges"
---

# TLADe Bridges — Third-Party Indicators and Add-ons

**Bring your own data feed and your own charting platform to
[TLADe](https://tradelikeadealer.com)** — the GEX analytics terminal
for futures and options traders.

This repo holds the integrations that run **outside** the TLADe
terminal — on TradingView, NinjaTrader 8, ATAS, MotiveWave, Sierra Chart,
MetaTrader 5 and broker/feed APIs. For indicators that run **inside** the TLADe
terminal itself (drawn natively on its LWChart canvas), see
[`../native/`](https://github.com/tradelikeadealer/tlade-bridges/blob/HEAD/native/).

## How It Works

```
Your Broker/Platform  ──>  Bridge (runs locally)  ──>  TLADe Terminal
   (TWS, NT8, etc.)        (Python/C#/any lang)        (auto-detects on localhost)
```

1. You run a bridge on your machine — a small local server that reads from your data feed
2. The TLADe terminal automatically detects it on `localhost:5000`
3. You get real-time data with zero latency and tick-accurate volume

**No data leaves your machine.** The bridge runs 100% locally.
