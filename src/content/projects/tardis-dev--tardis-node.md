---
repo: "tardis-dev/tardis-node"
name: "tardis-node"
description: "Convenient access to tick-level real-time and historical cryptocurrency market data via Node.js"
readmeQualityOk: true
url: "https://github.com/tardis-dev/tardis-node"
homepage: "https://docs.tardis.dev/api/node-js"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["historical-data", "cryptocurrency-exchanges", "cryptocurrency-api", "orderbook", "trading", "exchange", "market-data", "bitmex", "orderbook-tick-data", "real-time"]
stars: 368
forks: 84
openIssues: 0
closedIssues: 52
watchers: 14
contributors: 6
recentReleases: 0
createdAt: "2019-06-13T08:46:04Z"
lastCommitAt: "2026-12-24T10:48:55Z"
lastReleaseAt: "2021-10-29T15:18:08Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 40
maintainers: ["thaaddeus", "marcinvalas"]
openGraphImageUrl: "https://opengraph.githubassets.com/0301a0b80ea6c451e5ae306bdd862a2a0f7075cd2f27cc65b506d957bcb4f476/tardis-dev/tardis-node"
---

# tardis-dev

Node.js `tardis-dev` library provides convenient access to tick-level real-time and historical cryptocurrency market data both in exchange native and normalized formats. Instead of callbacks it relies on [async iteration (for await ...of)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of) enabling composability features like [seamless switching between real-time data streaming and historical data replay](https://docs.tardis.dev/node-client/normalization#seamless-switching-between-real-time-streaming-and-historical-market-data-replay) or [computing derived data locally](https://docs.tardis.dev/node-client/normalization#computing-derived-data-locally).

```javascript
import { replayNormalized, normalizeTrades, normalizeBookChanges } from 'tardis-dev'

const messages = replayNormalized(
  {
    exchange: 'binance',
    symbols: ['btcusdt'],
    from: '2024-03-01',
    to: '2024-03-02'
  },
  normalizeTrades,
  normalizeBookChanges
)

for await (const message of messages) {
  console.log(message)
}
```
