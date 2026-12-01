---
repo: "owneraio/finp2p-ethereum-adapter"
name: "finp2p-ethereum-adapter"
description: "Ownera FinP2P adapter for EVM-compatible chains"
readmeQualityOk: true
url: "https://github.com/owneraio/finp2p-ethereum-adapter"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 8
forks: 0
openIssues: 24
closedIssues: 33
watchers: 4
contributors: 9
recentReleases: 0
createdAt: "2024-03-19T12:23:25Z"
lastCommitAt: "2026-12-01T09:08:21Z"
lastReleaseAt: "2025-06-23T10:17:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 50
maintainers: ["ancalled", "GRiMe2D", "dvrkni"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c29a4cd7124bc3f2275d181ac4ec88abb84c834e6f916e7c9b2c282da4d766c/owneraio/finp2p-ethereum-adapter"
---

© 2025 XCap Ecosystem Ltd trading as Ownera®. All rights reserved. SPDX-License-Identifier: Apache-2.0

# FinP2P Ethereum Reference Adapter

The FinP2P Ethereum adapter is a reference implementation of a FinP2P adapter to EVM compatiable ledgers. It allows to execute FinP2P instructions to trade tokenized assets on the Ethereum network.
The Adapter communicated with a FinP2P proxy contract on Ethereum network which is responsible to verify and execute the asset movements on chain.

## Plugins

The adapter runs in FinP2P-contract mode only: asset movements go through the FinP2P operator contract. Custody providers (Fireblocks, DFNS, and others) are served by the generic custody adapter, not by this repo.

| Plugin | Package | Registration |
| :--- | :--- | :--- |
| Ownera triparty collateral (payments) | `@owneraio/finp2p-ethereum-collateral` | `COLLATERAL_REGISTRY_ADDRESS` + `COLLATERAL_AGENT_PRIVATE_KEY` |

## Documentation

- [Design choices](https://github.com/owneraio/finp2p-ethereum-adapter/blob/HEAD/specs/design.md)
- [Contract details and scripts](https://github.com/owneraio/finp2p-ethereum-adapter/blob/HEAD/finp2p-contracts/README.md)
