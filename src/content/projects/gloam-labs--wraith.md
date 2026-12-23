---
repo: "gloam-labs/wraith"
name: "wraith"
description: "Soroban incoming transfer indexer for Stellar — fills the Horizon gap for SAC/SEP-41 token events by recipient address"
readmeQualityOk: true
url: "https://github.com/gloam-labs/wraith"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 7
forks: 128
openIssues: 29
closedIssues: 265
watchers: 0
contributors: 114
recentReleases: 0
createdAt: "2026-03-31T17:08:48Z"
lastCommitAt: "2026-12-23T10:44:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 77
maintainers: ["Miracle656", "Asheeyah23", "Praizfotos"]
openGraphImageUrl: "https://opengraph.githubassets.com/485b87780a47d4e8b3cfdb44eb9dddbc2e58986efffea20b1b3d3cdf357d4895/gloam-labs/wraith"
---

# Wraith 👻

> **Soroban incoming token transfer indexer** — fills the gap that Horizon leaves open.

Horizon indexes Classic Stellar operations (payments, path payments) but does **not** index Soroban `transfer` events by recipient address. Wraith polls Stellar RPC `getEvents`, parses CAP-67/SEP-41 token events (`transfer`, `mint`, `burn`, `clawback`), stores them in Postgres, and exposes a REST API to query by address.

***
