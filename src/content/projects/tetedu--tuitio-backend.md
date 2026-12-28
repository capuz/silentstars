---
repo: "tetedu/tuitio-backend"
name: "tuitio-backend"
description: "Indexer and REST API for Tuitio — milestone-gated tuition escrow on Stellar"
readmeQualityOk: true
url: "https://github.com/tetedu/tuitio-backend"
homepage: "https://tuitio-frontend.vercel.app"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["go", "indexer", "postgres", "rest-api", "soroban", "stellar"]
stars: 8
forks: 38
openIssues: 12
closedIssues: 120
watchers: 0
contributors: 39
recentReleases: 1
createdAt: "2026-09-03T09:35:26Z"
lastCommitAt: "2026-12-28T14:40:06Z"
lastReleaseAt: "2026-09-08T15:55:08Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 73
maintainers: ["temieehade-coder", "sunred-liu", "barnabasolutayo-lgtm"]
openGraphImageUrl: "https://opengraph.githubassets.com/a93a7e6fb0af148d3800332e11b604e061581d626ac1396dbd3076a0a068e738/tetedu/tuitio-backend"
---

# Tuitio · Backend

**Live demo:** <https://tuitio-frontend.vercel.app> (Stellar testnet, Freighter wallet)

**Go indexer and REST API for the Tuitio protocol.** It watches the deployed
Soroban contracts on Stellar, decodes every contract event from XDR, and folds
them into a Postgres read model the frontend can query.

## What it does

- **Polls** the Soroban RPC `getEvents` for the two Tuitio contracts.
- **Decodes** contract events (typed `#[contractevent]` structs arriving as
  XDR: snake_case symbols, topic fields in the topic array, the rest in a
  data map).
- **Applies** them to Postgres idempotently — the cursor and the events it
  covers commit in one transaction, and every write is a max- or upsert-style
  operation, so a crash mid-batch replays to the same state.
- **Serves** a REST API: public reads, plus authenticated and audited admin
  actions.
