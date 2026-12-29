---
repo: "simonro/Trading-Journal-AI"
name: "Trading-Journal-AI"
description: "Local-first AI trading journal. Import your broker CSV, get round-trip trades, KPIs and Claude-powered diary analysis. Runs on your own machine. No account, no telemetry, MIT."
readmeQualityOk: true
url: "https://github.com/simonro/Trading-Journal-AI"
homepage: "https://www.youtube.com/@tapetoedge"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [52, 40]
topics: ["anthropic", "claude", "claude-code", "day-trading", "fastapi", "interactive-brokers", "local-first", "python", "react", "self-hosted"]
stars: 159
forks: 58
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 2
createdAt: "2026-09-06T23:58:23Z"
lastCommitAt: "2026-12-29T11:26:07Z"
lastReleaseAt: "2026-11-01T18:08:12Z"
status: "thriving"
tags: []
healthScore: 67
undervaluedScore: 29
maintainers: ["tapetoedge", "simonro", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1359591685/4b7bcb86-a760-4f25-97f2-7f036edd6b86"
discussionCount: 1
---

# Trading Journal AI

A trading journal that runs on your own machine. Import your broker's CSV and it rebuilds your
round-trip trades, tracks the numbers that matter (win rate, profit factor, expectancy, drawdown,
MFE/MAE, exit efficiency), and, if you want it to, uses Claude to read your trading diary and grade
your days on process.

- **Your data stays on your computer.** One SQLite file, no account, no telemetry.
- **The numbers are not AI.** Trade grouping, P&L, fees and statistics are plain code with tests.
  AI is an optional coaching layer on top.
- **Stocks, options and futures**, with partial fills, scale-ins and shorts grouped automatically.
- **Thinkorswim and Interactive Brokers** importers, seven more in beta (Tradovate, NinjaTrader,
  TopstepX, Webull, tastytrade, TradeStation, Power E*TRADE), and a template for any other broker.
- **Four looks**: Original, Minimal, Natural and Pro terminal, picked in Settings.
- **One-command install**: `docker compose up -d`, or a setup script on Windows, Mac and Linux.
- **Free and MIT licensed.** No paid tier.
