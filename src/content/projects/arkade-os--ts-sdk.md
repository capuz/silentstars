---
repo: "arkade-os/ts-sdk"
name: "ts-sdk"
description: "The Arkade SDK is a TypeScript library for building Bitcoin wallets and execute Bitcoin contracts."
readmeQualityOk: true
url: "https://github.com/arkade-os/ts-sdk"
homepage: "https://www.npmjs.com/package/@arkade-os/sdk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 48
forks: 40
openIssues: 51
closedIssues: 189
watchers: 3
contributors: 31
recentReleases: 0
createdAt: "2024-12-24T17:18:04Z"
lastCommitAt: "2026-12-21T10:02:41Z"
lastReleaseAt: "2025-04-14T15:30:02Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 95
undervaluedScore: 63
maintainers: ["pietro909", "Kukks", "louisinger"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/907949098/c14d7456-9843-42e7-8020-ad9b6212b5ce"
---

# Arkade Monorepo

TypeScript packages for the Arkade Bitcoin wallet ecosystem: onchain and offchain wallets via Arkade, and Arkade Intents asset swaps.

## Packages

| Package | Description |
|---------|-------------|
| [`@arkade-os/sdk`](https://github.com/arkade-os/ts-sdk/blob/HEAD/packages/sdk/) | Bitcoin wallet SDK with Taproot and Arkade support |
| [`@arkade-os/swap`](https://github.com/arkade-os/ts-sdk/blob/HEAD/packages/swap/) | Client-side Arkade Intents asset swaps: state a route, get an outcome — pay, receive, exchange |
| [`@arkade-os/solver-discovery`](https://github.com/arkade-os/ts-sdk/blob/HEAD/packages/solver-discovery/) | Solver-card discovery from registries, pinned cards, and Nostr |
| [`@arkade-os/spellbook`](https://github.com/arkade-os/ts-sdk/blob/HEAD/packages/spellbook/) | Reusable Arkade Language spells to import into your own contracts |

The [`regtest/`](https://github.com/arkade-os/ts-sdk/blob/HEAD/regtest/) directory is a shared regtest environment, vendored as the
[arkade-regtest](https://github.com/ArkLabsHQ/arkade-regtest) git submodule.

## Prerequisites

- Node.js >= 24.22.1 < 27 (LTS; see `.nvmrc`)
- pnpm >= 10.25.0 < 11
