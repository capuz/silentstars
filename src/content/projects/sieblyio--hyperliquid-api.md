---
repo: "sieblyio/hyperliquid-api"
name: "hyperliquid-api"
description: "Complete Hyperliquid JavaScript SDK for REST APIs & WebSockets for all JavaScript & Node.js runtimes. TypeScript first."
readmeQualityOk: true
url: "https://github.com/sieblyio/hyperliquid-api"
homepage: "https://sieblyio.github.io/docs/hyperliquid/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["cryptocurrency", "hyperliquid", "hyperliquid-api", "hyperliquid-bot", "javascript", "nodejs", "sdk", "typescript", "dex", "perpetual-futures"]
stars: 5
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-07-29T16:22:08Z"
lastCommitAt: "2026-12-21T11:01:42Z"
lastReleaseAt: "2026-11-25T17:03:03Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 78
undervaluedScore: 65
maintainers: ["tiagosiebler", "JJ-Cro", "harbourlark"]
openGraphImageUrl: "https://opengraph.githubassets.com/0deed124719ba22fbe8f5ea7a1a14513e6b11792ac999d86b686fa5fa57653bf/sieblyio/hyperliquid-api"
fundingLinks: ["GITHUB:https://github.com/tiagosiebler"]
---

# Hyperliquid JavaScript & TypeScript SDK for REST APIs & WebSockets

[1]: https://www.npmjs.com/package/@siebly/hyperliquid-api

Professional Node.js, JavaScript & TypeScript SDK for the Hyperliquid REST APIs, WebSocket APIs & WebSocket Events. Over 4.5 million npm downloads across 10+ SDKs. It runs on all JavaScript runtimes, including Bun, Deno, browsers, React Native and Cloudflare Workers.

- REST: one `RestClient` for public market data, account information, trading, transfers, staking, vaults, subaccounts and more.
- WebSockets: `WebsocketClient` for streaming subscriptions, plus `WebsocketAPIClient` for the same promise-driven methods over the WebSocket API.
- Testnet: pass `testnet: true` on `RestClient` or `WebsocketClient`.
- Agent wallets: approve an API wallet with `approveApiWallet()` (Hyperliquid `approveAgent`), and pass `accountAddress` for the master account.
- Typed responses: TypeScript declarations for REST and WebSocket requests and responses. JavaScript works too; TypeScript is recommended.
