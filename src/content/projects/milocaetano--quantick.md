---
repo: "milocaetano/quantick"
name: "quantick"
description: "Real-time alternative bar charts for order flow trading: tick, volume, dollar and imbalance bars from live market data. Rust desktop app with a bot-ready engine."
readmeQualityOk: true
url: "https://github.com/milocaetano/quantick"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 58
forks: 10
openIssues: 167
closedIssues: 285
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-22T03:27:18Z"
lastCommitAt: "2026-12-14T19:50:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 33
maintainers: ["milocaetano"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e0794c5e2d0ec98ff46d43e548d6b76308b970c3912c7bbd447855ff42d9dd3/milocaetano/quantick"
discussionCount: 4
---

Liquidity heatmap, aggression bubbles and footprint on tick, volume and imbalance bars.<br>
  Paper-trade and backtest on the same bars you read live, on one deterministic Rust engine.<br>

> **Status:** in active development and used daily on crypto and Brazilian (B3) futures. APIs still change. **Orders are paper by default**; routing to a MetaTrader 5 account exists but is off until enabled in configuration.

## What it is

- **Bars that measure activity, not the clock.** A 1-minute bar at the open and one at lunch can hold fifty times different trading. Tick, deal, volume, dollar, imbalance and Renko bars close on activity, so delta stays comparable bar to bar (Ané & Geman, 2000; López de Prado, *Advances in Financial Machine Learning*). Time bars from seconds to monthly are there too.
- **What you see is what you backtest.** The chart, the paper account and the backtest share one deterministic engine and one order and fill core, so there is no second bar builder to drift.
