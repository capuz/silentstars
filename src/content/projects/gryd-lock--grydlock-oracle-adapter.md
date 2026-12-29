---
repo: "Gryd-lock/grydlock-oracle-adapter"
name: "grydlock-oracle-adapter"
description: "Fetches a 0–100 on-chain risk score for a Stellar address via Soroban."
readmeQualityOk: true
url: "https://github.com/Gryd-lock/grydlock-oracle-adapter"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 7
forks: 28
openIssues: 15
closedIssues: 74
watchers: 0
contributors: 20
recentReleases: 2
createdAt: "2026-07-06T17:21:23Z"
lastCommitAt: "2026-12-29T13:49:15Z"
lastReleaseAt: "2026-12-29T13:07:32Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 49
maintainers: ["knytcomics-ui", "collinsezedike", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/f34011a76651ae466e50ab7c4ec0d22c9df1825155acd4550f7369455d53bb87/Gryd-lock/grydlock-oracle-adapter"
---

# grydlock-oracle-adapter 🔌

Read-client that fetches a 0–100 risk score for a Stellar address or asset from an on-chain risk oracle, and exposes it to the Gryd Lock extension behind a stable interface.

## Overview

`grydlock-oracle-adapter` is the closest thing Gryd Lock has to a backend — but it runs no server. It is a small, read-only client: given a destination, it calls a Soroban smart contract, reads a score, and returns it. Nothing more.

### Quick start: read a live testnet score

```ts
import { createSorobanOracle, GRYDLOCK_TESTNET, OracleError } from 'grydlock-oracle-adapter';

const oracle = createSorobanOracle({ ...GRYDLOCK_TESTNET, environment: 'development' });

try {
  const r = await oracle.getScoreDetailed(
    'GD7XPB2A7CG5Z4ICV24B3LXCRHAEJRFEK4OEW3ZIOQAPJOHAXBB7QHGE',
  );
  console.log(
    `score ${r.score} (${r.cacheStatus}) from ${r.contractId} @ ledger ${r.ledgerSequence}`,
  );
} catch (e) {
  console.log(e instanceof OracleError ? `no score: ${e.code}` : e); // never a fake 0
}
// → score 92 (live) from CCEW54RLKPKPGI6HAQUGAGZS6ZNVGW3CG5X74HII2Z44D7SITQFCRQPM
```
