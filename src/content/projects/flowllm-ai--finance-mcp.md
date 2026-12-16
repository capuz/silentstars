---
repo: "FlowLLM-AI/finance-mcp"
name: "finance-mcp"
description: "LLM-powered MCP server for building financial deep-research agents, integrating web search, Crawl4AI scraping, and entity extraction into composable analysis flows."
readmeQualityOk: true
url: "https://github.com/FlowLLM-AI/finance-mcp"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [67, 22]
topics: ["agent", "deep-research-agent", "finance", "finance-mcp", "mcp", "mcp-server"]
stars: 26
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-12-09T04:25:24Z"
lastCommitAt: "2026-12-16T09:11:08Z"
lastReleaseAt: "2025-12-16T11:52:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 20
maintainers: ["jinliyl"]
openGraphImageUrl: "https://opengraph.githubassets.com/98ff95a466b4629413a094239999e092cffe2af2ee75b7edeeea9af38feab001/FlowLLM-AI/finance-mcp"
---

## What is Finance MCP?

Download **CLS news** and **Binance one-minute spot candles** on demand or on a schedule. The bundled agent skill explains [how news revisions affect a backtest](https://github.com/FlowLLM-AI/finance-mcp/blob/HEAD/finance_mcp/builtin/skills/finance-mcp/references/cls_news.md) and [why a Shanghai trading day spans two UTC files](https://github.com/FlowLLM-AI/finance-mcp/blob/HEAD/finance_mcp/builtin/skills/finance-mcp/references/binance_klines.md). Both notes are in Chinese.

## Quickstart

Use Python 3.11 or newer on Linux or macOS. Activate the same Python environment in both terminals.

**1. Install from source**

```sh
git clone https://github.com/FlowLLM-AI/finance-mcp.git
cd finance-mcp
pip install -e .
```

**2. Start the service in terminal A and leave it running**

```sh
# HTTP  http://127.0.0.1:8080
# MCP   http://127.0.0.1:8080/mcp
# Optional on loopback. Uncomment and replace the token to enable authentication.
# export FLOWLLM_TOKEN="<your-private-token>"

# Host and port are optional. For these defaults, run finance-mcp start.
finance-mcp start service.host=127.0.0.1 service.port=8080
```
