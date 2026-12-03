---
repo: "GSX-Eis/alphakiln"
name: "alphakiln"
description: "AI-native, 100% local quantitative research harness — end-to-end factor mining, causal evaluation, synthesis & backtest via CLI and MCP."
readmeQualityOk: true
url: "https://github.com/GSX-Eis/alphakiln"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "algorithmic-trading", "alpha-research", "backtesting", "duckdb", "factor-investing", "mcp", "python", "quantitative-finance", "time-series"]
stars: 22
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-11-10T13:31:37Z"
lastCommitAt: "2026-12-02T08:52:09Z"
lastReleaseAt: "2026-12-02T06:19:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["GSX-Eis"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb5f5a1f630e4bd718b146e1c2fb83b559344cc60faf22c4946ceaee3cf9992d/GSX-Eis/alphakiln"
postedAt: "2026-11-16T04:39:55.630Z"
---

# AlphaKiln

**An AI-native, end-to-end quantitative research harness — one closed loop from Factor Mining → Factor Evaluation → Factor Synthesis → Local Backtest via CLI and MCP.**

**100% Local & Offline · Zero Telemetry / Zero Data Upload · Once dependencies are installed, the full workflow runs air-gapped** *(network access occurs only when you opt in to fetch optional public market benchmarks)*

English · [简体中文](https://github.com/GSX-Eis/alphakiln/blob/HEAD/README.zh-CN.md)

## End-to-End Quantitative Workflow

### 1. Factor Mining

*Automated search without brittle manual formulas.*

- **PyTorch DSO** (policy search with structural priors) + **DEAP GP** (genetic programming meld) + **QuantaAlpha** proposal gate
- Compiles passing candidates into standalone, auditable `FactorBase` modules
- Extra: `[mining]` (`torch`, `deap`) · Entry: `symbolic-factor-mining` · [run_symbolic_factor_mining.py](https://github.com/GSX-Eis/alphakiln/blob/HEAD/run_symbolic_factor_mining.py)

### 2. Factor Evaluation & Anti-Overfitting

*Blocks lookahead bias and lucky-trial inflation.*
