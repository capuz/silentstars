---
repo: "PyneSys/pynecore"
name: "pynecore"
description: "Pine Script-compatible Python runtime for indicators and strategies, validated against TradingView on real published scripts"
readmeQualityOk: true
url: "https://github.com/PyneSys/pynecore"
homepage: "https://pynecore.org"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["backtesting-engine", "pinescript", "python", "financial-data", "pine-script", "technical-analysis", "trading-strategies", "framework", "library", "open-source"]
stars: 326
forks: 98
openIssues: 4
closedIssues: 130
watchers: 8
contributors: 3
recentReleases: 0
createdAt: "2025-01-02T23:42:43Z"
lastCommitAt: "2026-12-16T14:39:50Z"
lastReleaseAt: "2025-06-21T14:41:38Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 99
undervaluedScore: 42
maintainers: ["wallneradam", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/911400708/0a459d63-81c4-4872-aa9d-f0f7e5d30d94"
discussionCount: 9
---

**Have Pine Script code? [Convert it to Python](#converting-pine-script)**

## What is PyneCore?

PyneCore runs Pine Script-style trading code in Python. You write ordinary Python, and PyneCore rewrites it at import time with AST transformations, so it executes bar by bar with Pine Script's semantics: series with history, variables that keep their value between bars, and `na` for missing data. The rest of the Python ecosystem stays available to the same code.

PyneCore is tested against TradingView on 1,512 published TradingView scripts (Pine Script v1 to v6, converted to Pyne code with [PyneComp](https://pynesys.io)). All 2,167 comparable outputs match, 100.000% of 265 million plotted values are bit-identical, and 674,524 strategy trades match TradingView's timing (snapshot 2026-12-16). Every script and every result is public at [Pyne in the Wild](https://wild.pynesys.io/), and the [Compatibility](https://pynecore.org/docs/overview/compatibility/) page lists the status of each Pine Script feature.
