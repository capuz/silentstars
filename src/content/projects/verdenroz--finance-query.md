---
repo: "Verdenroz/finance-query"
name: "finance-query"
description: "Open-source API for financial data. Get quotes, historical data, technical indicators, and more."
readmeQualityOk: true
url: "https://github.com/Verdenroz/finance-query"
homepage: "https://verdenroz.github.io/finance-query/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["python", "alternative-data", "backtesting", "finance", "market-data", "rust", "stock-data", "technical-analysis"]
stars: 54
forks: 13
openIssues: 5
closedIssues: 79
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2024-04-07T00:08:39Z"
lastCommitAt: "2026-12-13T17:39:00Z"
lastReleaseAt: "2024-08-29T20:11:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 57
maintainers: ["Verdenroz", "soothfast-bot[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ad40201b095062ad581df21feda549009be9bdc2eca300645d630d9bbc061d7/Verdenroz/finance-query"
discussionCount: 1
---

Rust library, CLI, and HTTP server for querying financial data.

## Hosted API

A free hosted version runs at [finance-query.com](https://finance-query.com):

```bash
# Get a quote
curl "https://finance-query.com/v2/quote/AAPL"

# Real-time streaming
wscat -c "wss://finance-query.com/v2/stream"

# GraphQL: interactive playground
open "https://finance-query.com/graphql"

# MCP: for AI agents (Claude, Cursor, Windsurf, etc.)
# Add to your MCP client config:
# { "url": "https://finance-query.com/mcp" }
```

## What's in this repository

- Library (`finance-query`): the core logic
- Server (`finance-query-server`): HTTP REST API, WebSocket, and GraphQL server
- MCP server (`finance-query-mcp`): 67 MCP tools for AI agents (Claude, Cursor, Windsurf, etc.)
- Derive macros (`finance-query-derive`): procedural macros for Polars DataFrame integration

## Quick start

### Library

Add to your `Cargo.toml`:

```toml
[dependencies]
finance-query = "3"

# Or with additional features
finance-query = { version = "3", features = ["dataframe", "indicators", "fred", "coingecko", "risk", "translation"] }
```

Single symbol:
