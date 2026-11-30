---
repo: "GSX-Eis/jq-factor-lab"
name: "jq-factor-lab"
description: "An AI-native quantitative research harness"
readmeQualityOk: true
url: "https://github.com/GSX-Eis/jq-factor-lab"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 22
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-10T13:31:37Z"
lastCommitAt: "2026-11-30T05:46:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 35
maintainers: ["GSX-Eis"]
openGraphImageUrl: "https://opengraph.githubassets.com/46f80cafbbbc7795cd31943c1d0db566fe147d82a7efad56fbc2e7f96e28fc6f/GSX-Eis/jq-factor-lab"
promoted: true
postedAt: "2026-11-16T04:39:55.630Z"
---

# JQ Factor Lab

**An AI-native, end-to-end quantitative research harness — one closed loop from Factor Mining → Factor Evaluation → Factor Synthesis → Local Backtest via CLI and MCP.**

English · [简体中文](https://github.com/GSX-Eis/jq-factor-lab/blob/HEAD/README.zh-CN.md)

## End-to-End Quantitative Workflow

### 1. Factor Mining

*Automated search without brittle manual formulas.*

- **PyTorch DSO** (policy search with structural priors) + **DEAP GP** (genetic programming meld) + **QuantaAlpha** proposal gate
- Compiles passing candidates into standalone, auditable `FactorBase` modules
- Extra: `[mining]` (`torch`, `deap`) · Entry: `symbolic-factor-mining` · [run_symbolic_factor_mining.py](https://github.com/GSX-Eis/jq-factor-lab/blob/HEAD/run_symbolic_factor_mining.py)

### 2. Factor Evaluation & Anti-Overfitting

*Blocks lookahead bias and lucky-trial inflation.*
