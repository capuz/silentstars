---
repo: "MetaMask/eth-json-rpc-filters"
name: "eth-json-rpc-filters"
description: "json-rpc-engine middleware implementing ethereum filter methods"
readmeQualityOk: true
url: "https://github.com/MetaMask/eth-json-rpc-filters"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
stars: 29
forks: 39
openIssues: 2
closedIssues: 23
watchers: 41
contributors: 40
recentReleases: 0
createdAt: "2017-06-14T00:06:42Z"
lastCommitAt: "2026-12-18T09:55:40Z"
lastReleaseAt: "2024-07-23T06:53:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 50
maintainers: ["cryptodev-2s", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/df3ed1c0bcc468dd60b23d124248a23303943a476099432d71df5f637c60e9c8/MetaMask/eth-json-rpc-filters"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/metamask"]
---

# `@metamask/eth-json-rpc-filters`

[json-rpc-engine](https://github.com/MetaMask/json-rpc-engine) middleware implementing Ethereum filter methods.
Backed by an [eth-block-tracker](https://github.com/MetaMask/eth-block-tracker) and web3 provider interface (`web3.currentProvider`).

## Installation

`yarn add @metamask/eth-json-rpc-filters`

or

`npm install @metamask/eth-json-rpc-filters`

### supported rpc methods

- `eth_newFilter`
- `eth_newBlockFilter`
- `eth_newPendingTransactionFilter`
- `eth_uninstallFilter`
- `eth_getFilterChanges`
- `eth_getFilterLogs`

### usage

basic usage:

```ts
import { createEthFilterMiddleware } from '@metamask/eth-json-rpc-filters';

const filterMiddleware = createEthFilterMiddleware({ blockTracker, provider });
engine.push(filterMiddleware);
```

cleanup:

```ts
// remove blockTracker handler to free middleware for garbage collection
filterMiddleware.destroy();
```

## Running Tests

```bash
yarn test
```

## Changelog

[`CHANGELOG.md`](https://github.com/MetaMask/eth-json-rpc-filters/blob/HEAD/CHANGELOG.md)
