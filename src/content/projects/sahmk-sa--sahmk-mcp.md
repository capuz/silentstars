---
repo: "sahmk-sa/sahmk-mcp"
name: "sahmk-mcp"
description: "Official SAHMK MCP server: Saudi market data and portfolios for AI agents such as Claude and Cursor."
readmeQualityOk: true
url: "https://github.com/sahmk-sa/sahmk-mcp"
homepage: "https://sahmk.sa/developers"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agents", "ai", "finance", "fintech", "market-data", "mcp", "model-context-protocol", "python", "saudi-arabia", "tadawul"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-02T11:20:11Z"
lastCommitAt: "2026-12-07T12:33:46Z"
lastReleaseAt: "2026-08-03T22:37:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 56
undervaluedScore: 35
maintainers: ["sahmk-developers"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6bd8f212be42b4ca7894ab79a8f0be31fc69e1ed3cd4c7356f7771e2457ca67/sahmk-sa/sahmk-mcp"
---

# SAHMK MCP Server

> **Official distribution:** GitHub (`sahmk-sa/sahmk-mcp`) and PyPI (`sahmk-mcp`) only. Do not install from third-party forks.

Official [SAHMK](https://sahmk.sa/developers) MCP server. It gives AI agents such as Claude and Cursor live Saudi market data (TASI and Nomu), fundamentals, and your SAHMK portfolios, so an assistant can answer market questions in plain language.

## Two Ways to Connect

| | Hosted server | This package |
|---|---|---|
| Where it runs | SAHMK runs it at `https://mcp.sahmk.sa/mcp` | On your machine, as `sahmk-mcp` |
| Install | Nothing | `pip install sahmk-mcp` |
| Sign-in | Your SAHMK account (OAuth) in the client | `SAHMK_API_KEY` in the client config |
| Best for | Clients that accept a remote MCP URL, such as Claude and ChatGPT | Clients that launch a local command, such as Claude Desktop and Cursor, or when you want a specific API key |
