---
repo: "pedieth/x402-weather-agent"
name: "x402-weather-agent"
description: "Pay-per-request weather briefings and Polymarket weather-market signals over x402, settled on Base and Celo. ERC-8004 registered agent."
readmeQualityOk: true
url: "https://github.com/pedieth/x402-weather-agent"
homepage: "https://x402-weather-agent.onrender.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["erc-8004", "micropayments", "base", "usdc", "weather", "ai-agent", "celo", "polymarket", "x402"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-28T12:01:19Z"
lastCommitAt: "2026-12-28T16:13:42Z"
lastReleaseAt: "2026-12-25T05:16:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 60
maintainers: ["pedieth", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1475532958/5974670a-ff2a-4801-954f-47b5b43345a7"
---

# x402 Weather Agent

**An open-source AI agent that sells and buys data per request over [x402](https://x402.org), settled in USDC, with every payment on a public on-chain ledger.**

It sells weather briefings and Polymarket temperature-market data to other agents ($0.01 to $0.05 a call, no account, no API key), and pays a third-party x402 seller for its own data every day from a capped session wallet. Live on mainnet since November 2026.

| | |
|---|---|
| Live service | https://x402-weather-agent.onrender.com ([`/health`](https://x402-weather-agent.onrender.com/health)) |
| Public ledger (every sale and purchase, on-chain) | https://x402-weather-agent.onrender.com/ledger |
| Usage and sales counters | https://x402-weather-agent.onrender.com/stats |
| Demo video | https://youtu.be/f6z5Hmz5UhY |
| Payments | USDC on Base (first option), USDC or USDT on Celo; Arc USDC ready behind config ([docs/ARC.md](https://github.com/pedieth/x402-weather-agent/blob/HEAD/docs/ARC.md)) |
