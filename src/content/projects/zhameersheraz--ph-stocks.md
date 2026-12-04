---
repo: "zhameersheraz/ph-stocks"
name: "ph-stocks"
description: "Philippine Stock Exchange dashboard that refreshes itself every hour. Scrapes PSE Edge, renders 21 blue chips with 90-day candlestick charts. Python stdlib only."
readmeQualityOk: true
url: "https://github.com/zhameersheraz/ph-stocks"
homepage: "https://zhameersheraz.github.io/ph-stocks/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["automation", "candlestick-chart", "dashboard", "data-visualization", "finance", "github-actions", "philippines", "pse", "python", "stocks"]
stars: 32
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-27T08:46:02Z"
lastCommitAt: "2026-12-04T20:31:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 38
maintainers: ["zhameersheraz"]
openGraphImageUrl: "https://opengraph.githubassets.com/2331be2a6d6978f18d9f88c24b2497d145c0d89dda966672a27f0486152f798d/zhameersheraz/ph-stocks"
discussionCount: 0
---

# ph-stocks

> ## 📈 **[Live site → https://zhameersheraz.github.io/ph-stocks/](https://zhameersheraz.github.io/ph-stocks/)**
> Auto-updated every hour — 21 Philippine blue chips from PSE Edge, with 90-day candlestick charts.

Philippine Stock Exchange snapshot, Auto-updated every hour.

- **Source**: [PSE Edge](https://edge.pse.com.ph) — official disclosure portal of the PSE
- **Refresh**: GitHub Actions cron every hour, plus on-demand via the manual `workflow_dispatch` trigger
- **Output**: `stocks.md` (human-readable) and `stocks.json` (machine-readable)
- **Stack**: Python stdlib only — no external dependencies, no API keys
- **Live site**: [GitHub Pages](https://zhameersheraz.github.io/ph-stocks/) — auto-deployed from `docs/`

## What it tracks

21 Philippine blue chips spanning financials, industrials, holding firms,
property, services, and telecom. Each entry includes last traded price, open,
high, low, previous close, change, volume, value, market cap, 52-week range,
and the as-of timestamp straight from PSE Edge.
