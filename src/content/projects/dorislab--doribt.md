---
repo: "DorisLab/DoriBT"
name: "DoriBT"
description: "A lightweight, high-performance backtesting framework for A-shares and ETFs: trading rules work out of the box, Numba-accelerated fast replay, and a complete trade ledger. Connect your own market data and research strategies with plain Python functions."
originalDescription: "A 股与 ETF 的轻量高性能回测框架：交易规则开箱即用，Numba 快速回放，完整交易账本。接入自有行情，用普通 Python 函数研究策略。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/DorisLab/DoriBT"
homepage: "https://dorislab.github.io/DoriBT/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["a-share", "backtesting", "etf", "numba", "python", "quantitative-finance", "china-stock-market", "lightweight", "portfolio-backtesting", "quantitative-research"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-10-05T19:53:38Z"
lastCommitAt: "2026-12-26T20:37:32Z"
lastReleaseAt: "2026-12-16T04:01:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 60
maintainers: ["DorisLab"]
openGraphImageUrl: "https://opengraph.githubassets.com/109a42681e1f42a939b3326ba00773791aefffd8ce6b21533a445e721642bb01/DorisLab/DoriBT"
---

# DoriBT

**0.10.2 Stable Release** · When you need to reproduce research results, pin the version and save the backtest configuration and the transaction-by-transaction ledger.

If you performed multi-security limit checks, cross-rule effective-date declarations, or large STAR Market order splitting with an older version, please re-verify your historical results following the [upgrade guide](https://dorislab.github.io/DoriBT/guide/install.html).

DoriBT is a Python portfolio backtesting framework for A-shares and exchange-traded ETFs, supporting daily, 1-minute, and 5-minute strategies. Multiple securities share a single cash account. The engine matches orders according to historical trading rules and handles fees, dividends, and stock splits and bonus issues. Backtest results include order-by-order submissions and fills, plus cash, positions, and equity at the end of each bar.
