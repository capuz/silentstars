---
repo: "ultratestbro/anywalletkit"
name: "anywalletkit"
description: "Any Wallet Kit — open wallet SDK: chains, swaps and bridges, DeFi modules"
readmeQualityOk: true
url: "https://github.com/ultratestbro/anywalletkit"
homepage: "https://docs.anywallet.tech"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["bitcoin", "cross-chain", "crypto-wallet", "defi", "evm", "hermes", "near", "react-native", "sdk", "solana"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-24T13:50:45Z"
lastCommitAt: "2026-11-30T12:39:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 55
maintainers: ["ultratestbro"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc79f91c1ca2decae2a2c0ab081ccafdf30df64a2f2394c84c420ae7813d7325/ultratestbro/anywalletkit"
---

# Any Wallet Kit

Open-source multichain wallet SDK. One seed phrase → accounts on EVM (31 networks),
Bitcoin, TON, Tron, Solana, NEAR and Zcash (transparent), with a single account interface that protocol
modules (swap, cross-chain swap, lending, staking, approvals, names) are written against.

> **Status: pre-1.0.** Versions are `0.x`: minor releases may still change the
> API. Packages: **[npmjs.com/org/anywalletkit](https://www.npmjs.com/org/anywalletkit)**, published with provenance. Documentation: **[docs.anywallet.tech](https://docs.anywallet.tech)**.

## Install

Every package is on npm under [`@anywalletkit`](https://www.npmjs.com/org/anywalletkit), published
from the [release workflow](https://github.com/ultratestbro/anywalletkit/blob/HEAD/RELEASING.md) with [provenance](https://docs.npmjs.com/generating-provenance-statements)
(`npm audit signatures` verifies it). Install only what you use:

```sh
npm install @anywalletkit/kit @anywalletkit/wallet-evm   # plus the chains and modules you need
# or: pnpm add …  ·  yarn add …
```
