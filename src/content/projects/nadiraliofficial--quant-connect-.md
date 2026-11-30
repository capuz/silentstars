---
repo: "NadirAliOfficial/Quant-Connect-"
name: "Quant-Connect-"
description: "quant connect strtegies completed clients projects"
readmeQualityOk: true
url: "https://github.com/NadirAliOfficial/Quant-Connect-"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["algorithmic-trading", "backtesting", "client-projects", "lean", "python", "quantconnect", "strategies"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2024-04-08T06:33:57Z"
lastCommitAt: "2026-11-30T15:19:02Z"
lastReleaseAt: "2026-11-30T15:19:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 43
maintainers: ["NadirAliOfficial"]
openGraphImageUrl: "https://opengraph.githubassets.com/31e95b0b9113c3d6cecd334f3cd155c63b1b2ec20a1c05495d9ff8e4ac8e4abc/NadirAliOfficial/Quant-Connect-"
---

# QuantConnect Client Strategies

A collection of algorithmic trading strategy projects built for clients on the QuantConnect LEAN platform. Includes backtested strategies across equities, options, and crypto.

## Strategies

| Strategy | Asset Class | Description |
|----------|------------|-------------|
| `momentum_equity.py` | US Equities | 12-1 momentum factor with monthly rebalance |
| `mean_reversion_atr.py` | US Equities | Z-score entry with ATR-based stop loss |
| `portfolio_rebalance.py` | Multi-Asset | Equal-weight rebalancing with drift threshold |
| `options_hedge.py` | Options | Delta-neutral hedge overlay using SPY puts |
| `triangular_arb.py` | Crypto | Cross-exchange triangular arbitrage scanner |

## Performance Summary

| Strategy | CAGR | Sharpe | Max DD |
|----------|------|--------|--------|
| Momentum Equity | 18.4% | 1.42 | -14.2% |
| Mean Reversion | 12.7% | 1.18 | -9.8% |
| Portfolio Rebalance | 11.2% | 0.98 | -11.5% |

## Usage

Upload `.py` files to QuantConnect Research Environment, or run locally:

```bash
pip install lean
lean backtest "MomentumEquity"
```

## Requirements

- Python 3.8+
- QuantConnect LEAN CLI (`lean` command) for local backtesting
