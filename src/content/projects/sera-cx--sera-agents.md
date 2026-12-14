---
repo: "sera-cx/sera-agents"
name: "sera-agents"
description: "Sera for Agents — landing page, three agent templates, bundled CLI, and a working x402 service. Built on the Sera MCP."
readmeQualityOk: true
url: "https://github.com/sera-cx/sera-agents"
homepage: "http://agents.sera.cx/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [70]
topics: ["agents", "ai-agents", "claude", "cursor", "fx", "mcp", "multi-currency", "openai-agents", "sera", "stablecoin"]
stars: 20
forks: 30
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-05-13T07:11:32Z"
lastCommitAt: "2026-12-14T19:55:34Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 71
undervaluedScore: 50
maintainers: ["douglasgan", "pulkit136", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c05535135f92ec33e27f5dc6a25a303083a741d74c6816de473b7c77e529f945/sera-cx/sera-agents"
discussionCount: 0
---

# Sera for Agents

**Templates, examples, docs, and x402 integrations built on top of [`sera-mcp`](https://github.com/sera-cx/sera-mcp).**

**Live site: [agents.sera.cx](https://agents.sera.cx)** · **Core MCP: [sera-cx/sera-mcp](https://github.com/sera-cx/sera-mcp)**

**Who this is for:** developers integrating Sera into an existing agent product, picking up a template to ship fast, or self-hosting an x402 service for agent-to-agent FX delivery.

Multi-currency settlement infrastructure for AI agents. Your agent holds an account on the Sera appchain, not a wallet on a chain: it quotes, converts and settles across 40 stablecoins and 22 fiat currencies — USD, SGD, MYR, JPY, EUR, GBP, BRL, MXN, IDR, and more — with instant finality, fees taken in the stablecoin being swapped, and a signed receipt for every settlement. Reached through an open Model Context Protocol server, six starter templates, a complete bundled agent, and x402 over HTTP.

Agents never see a chain ID, an RPC or a gas price. Owners authorise agent keys with a **mandate** — a notional cap in the owner's home currency, a pair allowlist, a destination allowlist, an expiry — and the chain enforces it, not the client.
