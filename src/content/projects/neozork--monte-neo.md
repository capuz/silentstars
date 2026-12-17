---
repo: "NeoZorK/Monte-Neo"
name: "Monte-Neo"
description: "Independent verifier for trading strategies written by AI agents and humans: catches look-ahead bias, hidden costs and overfitting. MCP server, CLI, GitHub Action, signed certificates."
readmeQualityOk: true
url: "https://github.com/NeoZorK/Monte-Neo"
homepage: "https://neozork.github.io/Monte-Neo/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["backtesting", "python", "algorithmic-trading", "quant", "ai-agents", "claude-code", "deflated-sharpe-ratio", "github-action", "llm-tools", "look-ahead-bias"]
stars: 13
forks: 1
openIssues: 10
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-23T11:29:35Z"
lastCommitAt: "2026-12-17T11:25:58Z"
lastReleaseAt: "2026-09-15T13:30:37Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 84
undervaluedScore: 56
maintainers: ["NeoZorK", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1140511673/fbb3a232-cbad-4abd-b3dd-455c7e119291"
discussionCount: 3
---

Catch look-ahead bias, hidden trading costs and overfitting before a backtest reaches your money.

> **Status: stable and maintained (v0.59.1).** Monte-Neo is the open reference implementation of the Alpha Readiness
> Level (ARL) standard. Re-run any strategy of the open catalog with `monte-neo registry try`,
> [submit your own](https://github.com/Protocolith/trading-strategy-registry/issues/new?template=submit-strategy.yml),
> or tell us what you found in [Discussions](https://github.com/NeoZorK/Monte-Neo/discussions).
> See the [roadmap](https://github.com/NeoZorK/Monte-Neo/blob/HEAD/docs/project/ROADMAP.md).

  or <a href="https://github.com/NeoZorK/Monte-Neo/issues/new/choose">tell us what it missed</a>.

---

## 60 seconds to your first REJECT

```bash
pip install monte-neo
monte-neo verify --demo
```

No files needed. Two strategies run on synthetic prices: one peeks at tomorrow's close and is **rejected**, the other does not and is
judged on its merits. Then try your own:

```bash
monte-neo verify --ohlcv data.csv --strategy my_strategy.py --n-trials 20 --out cert.json
monte-neo repair --explain cert.json     # what each finding means and what to do
```

Where to go next:
