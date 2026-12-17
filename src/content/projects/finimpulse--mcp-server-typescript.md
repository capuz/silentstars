---
repo: "finimpulse/mcp-server-typescript"
name: "mcp-server-typescript"
description: "Financial data MCP server"
readmeQualityOk: true
url: "https://github.com/finimpulse/mcp-server-typescript"
homepage: "https://developers.finimpulse.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai", "mcp", "model-context-protocol", "typescript", "finimpulse", "api", "developer-tools", "financial-api", "fintech", "market-data"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-17T12:24:17Z"
lastCommitAt: "2026-12-17T10:19:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 58
maintainers: ["oleksandr-kupenko", "softoria-tivikov", "ledjis"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d0f79ddc54065e52ad481690844b1edd22aa2cb161aa8059d4f6ab6a405eed7/finimpulse/mcp-server-typescript"
---

# FinImpulse MCP Server

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server that provides structured financial market data to AI systems and development tools through the [FinImpulse API](https://finimpulse.com/api/).

It allows AI systems to access FinImpulse data — including stocks, ETFs, mutual funds, fundamentals, and market indicators — using a standardized MCP interface. The server acts as a bridge between the FinImpulse API and any MCP-compatible client, enabling LLMs and automation tools to retrieve financial data in a consistent format without building custom integrations.

> **Hosted server available.** You can connect any Streamable HTTP MCP client directly to `https://mcp.finimpulse.com/mcp` and authenticate via OAuth — no API token setup required. See [Quick Start](#quick-start) below.

## How It Works

```
AI Client (Claude / ChatGPT / Cursor / ...)
        ↓
   MCP Server
        ↓
  FinImpulse API
        ↓
  Financial Data
```
