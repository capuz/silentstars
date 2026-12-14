---
repo: "dongsheng123132/moneyswitch"
name: "moneyswitch"
description: "Give your AI an API key for money. MoneyKeys with budgets, host limits and human approval for agent payments over x402; USDC on Base and Monad, Solana devnet. Self-hosted — the private key never goes to the AI."
readmeQualityOk: true
url: "https://github.com/dongsheng123132/moneyswitch"
homepage: "https://moneyswitch.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [73]
topics: ["ai-agents", "api-key", "monad", "openai-compatible", "usdc", "x402", "base", "http-402", "solana", "wallet"]
stars: 9
forks: 4
openIssues: 6
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-09-25T16:22:55Z"
lastCommitAt: "2026-12-14T10:05:12Z"
lastReleaseAt: "2026-11-10T09:47:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 56
maintainers: ["dongsheng123132"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c69b691fe313df9f98b4823350e56b6bb148e6377d731cd8f98cbe508e14fb0/dongsheng123132/moneyswitch"
---

# MoneySwitch

**A programmable, self-hosted Web3 cloud wallet for AI bots.**

**作者 / Author：He Fangsheng (贺方升 / 贺去病; also known as Dosen) · [hequbing.com](https://www.hequbing.com)** — 全部开源项目：[hequbing.com 项目页](https://www.hequbing.com/#p-moneyswitch)

[Website](https://moneyswitch.dev) · [Watch the demo](https://moneyswitch.dev/videos/technical-demo/) · [Try it](https://moneyswitch.dev/pilot/) · [Contribute a PR](https://github.com/dongsheng123132/moneyswitch/blob/HEAD/CONTRIBUTING.md#first-pr) · [中文](https://github.com/dongsheng123132/moneyswitch/blob/HEAD/README.zh-CN.md)

Your agents run across laptops, desktops and cloud servers. Give each one a **MoneyKey** with its own spending rules, connected to one wallet service on your own server. The AI calls an HTTP API; the wallet's private key stays on the server.

- **One key per agent:** daily, total and per-request limits, allowed hosts, expiry and revocation.
- **Human control:** payments at or above a configured approval threshold wait for approval; hard spending limits still apply.
- **Traceable payments:** per-key bills, payment outcomes and transaction links for compatible x402 services, using USDC on Monad or Base.
