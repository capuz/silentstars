---
repo: "hamgua/alpha-trading-bot-okx"
name: "alpha-trading-bot-okx"
description: "Alpha Trading Bot OKX - A modular-architecture cryptocurrency trading bot for OKX, supporting AI-driven automated trading strategies."
originalDescription: "Alpha Trading Bot OKX - 基于模块化架构的OKX加密货币交易机器人，支持AI驱动的自动化交易策略。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hamgua/alpha-trading-bot-okx"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 30
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-10T11:08:23Z"
lastCommitAt: "2026-12-22T08:55:35Z"
lastReleaseAt: "2025-12-24T09:55:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 46
maintainers: ["hamgua"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e13e37fe6b754b49b60796aa007a44f79cf78edb2bbb1358092cd44dd7a4465/hamgua/alpha-trading-bot-okx"
---

# Alpha Trading Bot OKX

A modular-architecture OKX cryptocurrency trading bot supporting AI-driven automated trading strategies, offering dual engines: standard mode and ML adaptive mode.

> Current version: **v3.120.319** (2026-12)

## Features

### 🚀 Core Architecture
- **Dual run modes** - `standard` mode (TradingBot v1, production default) / `adaptive` mode (AdaptiveTradingBot v2, with ML learning), switchable via `BOT_MODE` or `--mode`
- **Streamlined refactor** - v3.100 completed an architecture streamlining (~15,200 lines → core streamlined), removing legacy modules and focusing on the signal–decision–execution main pipeline
- **Asynchronous processing** - All network requests run asynchronously to improve performance
- **Centralized threshold management** - `config/thresholds.py` serves as the Single Source of Truth, with all parameter thresholds defined centrally
- **State persistence** - High-water marks, daily limit counters, stop-loss ratchets, and decision logs are all persisted; process restarts do not reset them, and there is no "reset-on-restart" vulnerability
