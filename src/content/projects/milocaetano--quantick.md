---
repo: "milocaetano/quantick"
name: "quantick"
description: "Real-time alternative bar charts for order flow trading: tick, volume, dollar and imbalance bars from live market data. Rust desktop app with a bot-ready engine."
readmeQualityOk: true
url: "https://github.com/milocaetano/quantick"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 57
forks: 10
openIssues: 166
closedIssues: 282
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-22T03:27:18Z"
lastCommitAt: "2026-12-12T18:48:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 33
maintainers: ["milocaetano"]
openGraphImageUrl: "https://opengraph.githubassets.com/50710ac8507dd9563c363547dc4129379a777644862586331a0268ec3d56b0ed/milocaetano/quantick"
discussionCount: 4
---

Liquidity heatmap, aggression bubbles and footprint on tick, volume and imbalance bars.<br>
  Paper-trade and backtest on the same bars you read live, on one deterministic Rust engine.<br>

> **Status:** in active development and used daily for live market reading on crypto and Brazilian (B3) futures. APIs still change. **Orders are paper by default:** they fill against real trades through a simulated fill model. Routing to a real or demo account through your MetaTrader 5 terminal exists but is off by default and enabled only in configuration.

## Why quantick

- **Bars that measure activity, not the clock.** Tick, volume, dollar and imbalance bars keep delta comparable whether the market is busy or quiet.
- **What you see is what you backtest.** The chart, the paper account and the backtest share one deterministic engine, so there is no second bar builder to drift.
- **Yours to read, run and automate.** MIT-licensed, local-only, and drivable by Claude Code or Codex over MCP at a permission level you grant.
