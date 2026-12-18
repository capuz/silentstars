---
repo: "Afristore/marketplace"
name: "marketplace"
description: "The on-chain marketplace for authenticated African art."
readmeQualityOk: true
url: "https://github.com/Afristore/marketplace"
homepage: "https://afristore-app.vercel.app"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [72, 26]
stars: 6
forks: 171
openIssues: 31
closedIssues: 920
watchers: 0
contributors: 159
recentReleases: 0
createdAt: "2026-03-16T19:09:52Z"
lastCommitAt: "2026-12-18T15:10:03Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 85
maintainers: ["Ultra-Tech-code", "idowuvictor", "kingdiggydoe-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffe41a95a92225edcf4cc07bd44d21a6f7f41e8ee4b884cb663751130ac44bb6/Afristore/marketplace"
---

# Afristore

> Decentralized marketplace for African art, built on Stellar + Soroban smart contracts.

## Architecture

```
Freighter/Magic Wallet ──► Next.js Frontend ──► Soroban Contracts (Stellar)
                              │       │
                              │       ▼
                              │  Pinata IPFS
                              │  (Images + Metadata)
                              │
                              ▼
                         Indexer (Node.js)
                              │
                              ▼
                         PostgreSQL (events, listings, offers, auctions)
                              │
                              ▼
                         Redis Cache + Prometheus Metrics
```
