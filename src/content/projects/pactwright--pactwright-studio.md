---
repo: "Pactwright/Pactwright-studio"
name: "Pactwright-studio"
description: "Refunds for AI-agent purchases, made visible and provable: indexes every Pactwright pact from Stellar, anchors receipts on-chain, shows each pact's timeline, and checks certificates."
readmeQualityOk: true
url: "https://github.com/Pactwright/Pactwright-studio"
homepage: "https://pactwright-studio-testnet.onrender.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["ai-agents", "escrow", "indexer", "merkle-proof", "nextjs", "receipts", "soroban", "stellar"]
stars: 24
forks: 0
openIssues: 16
closedIssues: 38
watchers: 2
contributors: 7
recentReleases: 1
createdAt: "2026-10-28T17:19:14Z"
lastCommitAt: "2026-11-30T19:30:31Z"
lastReleaseAt: "2026-11-01T07:49:10Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["mallison031", "Teescom"]
openGraphImageUrl: "https://opengraph.githubassets.com/462b3e68fa69788bb622045607f2a1760d293fdb4e508681b86a6ab21c640c49/Pactwright/Pactwright-studio"
---

Public pact timelines, verifiable receipts, and dashboards for sellers and agent owners.

> [Watch the full film (1080p, 60 fps, with music and sound)](https://github.com/Pactwright/Pactwright-studio/releases/download/v0.1.0-rc.1/brag.mp4)  
> *One agent, four purchases, four different endings on Stellar testnet: paid pro rata for 3 of 4 pages, refunded for a tortilla recipe, refunded when nobody answered, and half refunded after a dispute.*

> **Important**
>
> **Live on testnet: [pactwright-studio.vercel.app](https://pactwright-studio.vercel.app).** It indexes the
> `pact` contract, and anchors receipts on the deployed `ReceiptAnchor`. Syncs land hours apart, not every
> 5 minutes ([Deploy](#deploy)); every proof verifies on-chain with `verify_receipt`. Testnet only, not
> audited. The seller and agent-budget pages still show sample data. [What works today](#what-works-today) has the details.
