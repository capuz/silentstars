---
repo: "MetaMask/eth-json-rpc-infura"
name: "eth-json-rpc-infura"
description: "json-rpc-engine middleware for Infura's endpoints"
readmeQualityOk: true
url: "https://github.com/MetaMask/eth-json-rpc-infura"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 54
forks: 57
openIssues: 5
closedIssues: 14
watchers: 55
contributors: 43
recentReleases: 0
createdAt: "2017-12-13T21:27:43Z"
lastCommitAt: "2026-12-10T14:52:42Z"
lastReleaseAt: "2024-10-18T09:01:54Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 32
maintainers: ["cryptodev-2s"]
openGraphImageUrl: "https://opengraph.githubassets.com/5cd4ac38b9976e28d0c92ebe3de949d820481d7db6a3b1f457bdef59918eccc4/MetaMask/eth-json-rpc-infura"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/metamask"]
---

# eth-json-rpc-infura

[`json-rpc-engine`](https://github.com/MetaMask/json-rpc-engine) middleware for
Infura's REST endpoints.

## Installation

`yarn add @metamask/eth-json-rpc-infura`

or

`npm install @metamask/eth-json-rpc-infura`

## Usage

### Creating a provider

```js
const { createInfuraProvider } = require('@metamask/eth-json-rpc-infura');
const EthQuery = require('eth-query');

const provider = createInfuraProvider({
  network: 'ropsten',
  projectId: 'abcdef1234567890',
});
const ethQuery = new EthQuery(provider);
ethQuery.blockNumber((err, result) => {
  if (err) {
    // do something with the error
  } else {
    // use the result in some way
  }
});
```

### Creating `json-rpc-engine` middleware

```js
const { createInfuraMiddleware } = require('@metamask/eth-json-rpc-infura');
const JsonRpcEngine = require('json-rpc-engine');

const engine = new JsonRpcEngine();
engine.push(
  createInfuraMiddleware({
    network: 'ropsten',
    projectId: 'abcdef1234567890',
  }),
);
const result = await engine.handle({
  id: 1,
  jsonrpc: '2.0',
  method: 'eth_blockNumber',
  params: [],
});
```
