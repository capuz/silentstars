---
repo: "astral-loom/astral-loom-kit"
name: "astral-loom-kit"
description: "Unified TypeScript SDK for building on Stellar — wallet adapters, transaction helpers, and human-readable error handling."
readmeQualityOk: true
url: "https://github.com/astral-loom/astral-loom-kit"
homepage: "https://astral-loom-site.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["blockchain", "cryptocurrency", "freighter", "sdk", "stellar", "stellar-sdk", "typescript", "wallet", "web3", "smart-contracts"]
stars: 7
forks: 6
openIssues: 120
closedIssues: 17
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-08-20T10:12:08Z"
lastCommitAt: "2026-12-17T11:26:06Z"
lastReleaseAt: "2026-12-06T15:44:40Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 75
undervaluedScore: 59
maintainers: ["Temmy2026", "dependabot[bot]", "Olasunkanmi975"]
openGraphImageUrl: "https://opengraph.githubassets.com/60f7779a0683e3fd729735afef9746610b2405ba2868ab45c585231ca397b6ba/astral-loom/astral-loom-kit"
discussionCount: 2
---

🌐 Website: https://astral-loom-site.vercel.app

---

## 📖 Overview

`astral-loom-kit` is a TypeScript toolkit for Stellar and Soroban dApp developers. It layers typed, higher-level workflows on top of `@stellar/stellar-sdk` so teams don't have to re-implement wallet adapters, Soroban RPC simulation/assembly/polling loops, transaction builders, or error mapping on every project.

### 🏗️ Modules

1. **Wallets (`src/wallets/`):** Unified `WalletAdapter` interface with adapters for **Freighter**, **Albedo**, and **xBull** (`FreighterAdapter`, `AlbedoAdapter`, `XBullAdapter`).
2. **Soroban Smart Contracts (`src/soroban/`):** End-to-end Soroban RPC workflow — typed `jsToScVal` / `scValToJs`, `buildInvokeContractTx`, `simulateContractCall`, `readContract`, `prepareContractTx` (simulate + assemble footprint/fees), and `submitAndPollTx`.
3. **Transactions (`src/transactions/`):** Safe builders for `buildPayment`, `buildCreateAccount`, `buildTrustline`, `buildBatchPayment`, `buildPathPayment`, and `buildAndSignTransaction` with configurable timeouts (180s default) and memos.
4.
