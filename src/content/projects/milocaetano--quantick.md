---
repo: "milocaetano/quantick"
name: "quantick"
description: "Real-time alternative bar charts for order flow trading: tick, volume, dollar and imbalance bars from live market data. Rust desktop app with a bot-ready engine."
readmeQualityOk: true
url: "https://github.com/milocaetano/quantick"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 59
forks: 11
openIssues: 166
closedIssues: 290
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-22T03:27:18Z"
lastCommitAt: "2026-12-17T10:19:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 33
maintainers: ["milocaetano"]
openGraphImageUrl: "https://opengraph.githubassets.com/c671ac288bac40107bb3e49351a90f7885ab744b20c952a5e9f9b2d54490e136/milocaetano/quantick"
discussionCount: 4
---

Liquidity heatmap, aggression bubbles and footprint on tick, volume and imbalance bars.<br>
  Paper-trade and backtest on the same bars you read live, on one deterministic Rust engine.<br>

> **Status:** in active development and used daily on crypto and Brazilian (B3) futures. APIs still change. **Orders are paper by default**; routing to a MetaTrader 5 account exists but is off until enabled in configuration.

## What it is

Quantick is a desktop program for reading order flow: who traded, at what price, and how the resting orders in the book reacted. It runs on your machine, reads public market data, and keeps what it saves in local files.
