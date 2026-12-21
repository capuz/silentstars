---
repo: "troyfol/Qullamaggie-Scanner"
name: "Qullamaggie-Scanner"
description: "Windows stock scanner for US equities, as a PyQt6 desktop app and a command line. 166 filter families (technical, volatility, relative strength, sector, earnings from Finviz, Zacks and Finnhub, estimate revisions), a composite score, run specs, scheduled jobs and a point-in-time backtester. Ships as a folder with two exes."
readmeQualityOk: true
url: "https://github.com/troyfol/Qullamaggie-Scanner"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-06T23:27:56Z"
lastCommitAt: "2026-12-21T06:11:39Z"
lastReleaseAt: "2026-08-12T16:54:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 53
maintainers: ["troyfol"]
openGraphImageUrl: "https://opengraph.githubassets.com/aeb57e403f72cd2a21e212a3beab5656c95016205507e8456a40ef4b01df43b6/troyfol/Qullamaggie-Scanner"
---

# Trading Scanner — Finnhub Fork (`trade_scanner_fh`)

A PyQt6 desktop application, plus a command-line twin, that screens the
entire US equity universe (~12,800 symbols) against 166 filter families:
technical, momentum, volatility, volume, relative strength, sector and
industry, earnings, analyst estimate revisions and finviz's fundamentals.
Every filter is a three-state control — **off**, **filter**, or
**display-only** (compute and show the value, colour it red where it would
have failed, but don't drop the row) — so a scan can be tightened or explored
without re-running it. A composite score ranks what survives, and a backtest
harness tests a screen against its own base rate at past dates, with p-values
corrected for every test you have run.

Earnings coverage is the part that took the most work. Three independent
per-quarter sources (**Finviz**, **Zacks**, **Finnhub**), all on the adjusted
/ non-GAAP basis, are merged per fiscal-quarter slot under a fixed priority,
with two more sources (**Nasdaq**, **Yahoo**) supplying last/next report
dates. Every fill writes a raw audit capture first, so any merge decision can
be replayed without re-hitting an upstream.
