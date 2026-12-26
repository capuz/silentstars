---
repo: "WenyuChiou/moodring"
name: "moodring"
description: "MoodRing is a daily sentiment scoring system for 5 equity markets (US, TW, JP, KR, EU). Measures retail investor mood on a daily scale using market-derived signals and compares against 16 years of historical patterns."
originalDescription: "MoodRing is a daily sentiment scoring system for 5 equity markets (US, TW, JP, KR, EU). Measures retail investor mood on a daily scale using market-derived signals and compares against 16 years of historical patterns."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/WenyuChiou/moodring"
homepage: "https://wenyuchiou.github.io/moodring/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-17T00:53:44Z"
lastCommitAt: "2026-12-26T12:03:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 56
maintainers: ["WenyuChiou"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f392102ea5514dea7991b0da630cf42eb2a0c8efbb2688cdb7c2178cc08c1d1/WenyuChiou/moodring"
---

# MoodRing

[Traditional Chinese](https://wenyuchiou.github.io/moodring/tw.html?market=tw) · [English](https://wenyuchiou.github.io/moodring/) · [Auto-update log](https://github.com/WenyuChiou/moodring/actions/workflows/daily-update.yml)

MoodRing shows price heat for US, Taiwan, Japan, Korea, and European stocks. Start with each market's closing date, score, and single-day change. Expand the intake log to check timeouts, missed records, and recalculations; expand the return test to check sample sizes and uncertainty.

**A score of 77 means a price heat of 77 / 100, and should not be read as a 77% chance of going up.** The score combines 14-day RSI, the position of the close relative to the recent high, and the 20-day price change. The [calculation method](https://github.com/WenyuChiou/moodring/blob/HEAD/reports/candidate/formula.md) and current weights can be verified in the research download file. US stocks are tracked by SPY; the rest, in order, are the Taiwan Weighted Index, Nikkei 225, KOSPI, and EURO STOXX 50. Each uses local trading days and original-currency prices.
