---
repo: "b40609/CatOS"
name: "CatOS"
description: "Crypto Agent Trading OS｜Turns trading ideas into verifiable, controllable strategies. Combines AI Agents, Decimal backtesting, and a local quant workstation; currently focused on research and local simulation."
originalDescription: "Crypto Agent Trading OS｜把交易想法變成可驗證、可控執行的策略。結合 AI Agent、Decimal 回測與本機量化工作台，目前聚焦研究與本機模擬。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/b40609/CatOS"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [62, 32]
topics: ["ai-agents", "algorithmic-trading", "backtesting", "crypto", "mcp", "python", "quantitative-finance"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-12T01:23:25Z"
lastCommitAt: "2026-12-22T12:54:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["b40609"]
openGraphImageUrl: "https://opengraph.githubassets.com/44cf05bfe50d02d2c10b9e46c1391ca141a3e505968ca92dc424bbbeed28dc8c/b40609/CatOS"
---

# CatOS

A quantitative trading tool for traders who use AI agents (Claude Code, Codex, etc.) to help develop strategies. On your own computer, turn a trading idea into a strategy, use backtesting and walk-forward validation to check how much is left after costs, then run it in risk-controlled simulated execution. Throughout, it only connects to `127.0.0.1`.

Current capabilities:

- **Research**: Decimal backtesting on closed K-line data, parameter optimization, and walk-forward validation. Results come with a cost breakdown, a buy-and-hold benchmark, and overfitting checks (DSR, PSR, PBO).
- **Agent interface**: Research features are available through a stdio MCP (`catos.research_mcp`). Agents can browse the strategy catalog, submit backtests and optimizations, and read results and reports.
- **Simulated execution**: Supervisor/Worker/risk control/ledger run the full "strategy → intent → risk control → fill → accounting" flow on a local fake exchange. Market data is fixed synthetic K-lines. The purpose is to validate this pipeline, not paper trading.
