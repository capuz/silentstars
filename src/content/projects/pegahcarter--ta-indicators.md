---
repo: "pegahcarter/ta-indicators"
name: "ta-indicators"
description: "Apply popular TA tools and charts to candlestick data with NumPy."
readmeQualityOk: true
url: "https://github.com/pegahcarter/ta-indicators"
homepage: "https://pegahcarter.github.io/ta-indicators/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python", "technical-analysis", "trading", "statistics", "backtesting", "crypto", "cryptocurrency", "trading-bot", "algorithms", "crypto-signal"]
stars: 154
forks: 33
openIssues: 1
closedIssues: 36
watchers: 6
contributors: 3
recentReleases: 3
createdAt: "2019-09-05T00:02:11Z"
lastCommitAt: "2026-12-28T13:51:11Z"
lastReleaseAt: "2026-12-25T15:46:29Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 51
maintainers: ["pegahcarter"]
openGraphImageUrl: "https://opengraph.githubassets.com/8adeb630ad17af762eab744e44b2185c946c96ea96611ff0130b31cd80d94289/pegahcarter/ta-indicators"
---

# TA-Indicators 1.1.0

Technical analysis indicators and charts for OHLCV data, written in NumPy.

## Install

```bash
pip install ta-indicators
```

The package is `ta-indicators` on PyPI and is imported as `ta_indicators`. It needs Python
3.9 or later and installs pandas, numpy and matplotlib with it. Releases before 1.0.0 were
published as `TAcharts` and imported as `TAcharts`.

## Quick start

```python
from ta_indicators.utils.ohlcv import OHLCV
from ta_indicators.indicators import sma, rsi, macd

df = OHLCV().btc  # 1-hour BTC candles

df["sma20"] = sma(df["close"], n=20)
df["rsi14"] = rsi(df["close"], n=14)
df["macd"] = macd(df["close"])

df[["date", "close", "sma20", "rsi14", "macd"]].tail(3)
```

|      | date                | close   | sma20   | rsi14 | macd  |
|------|---------------------|--------:|--------:|------:|------:|
| 7937 | 2019:11:28 21:00:00 | 7488.05 | 7504.84 | 51.49 | 10.00 |
| 7938 | 2019:11:28 22:00:00 | 7472.41 | 7502.91 | 49.86 |  8.19 |
| 7939 | 2019:11:28 23:00:00 | 7461.79 | 7500.57 | 48.73 |  5.96 |
