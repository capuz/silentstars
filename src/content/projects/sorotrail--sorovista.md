---
repo: "sorotrail/SoroVista"
name: "SoroVista"
description: "Contract explorer and event-data UI for Stellar/Soroban. Browse decoded contract events with readable topics and values. Works with SoroTrail: SoroTrail indexes and stores the events, SoroVista is the interface for exploring them."
readmeQualityOk: true
url: "https://github.com/sorotrail/SoroVista"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["blockchain", "explorer", "golang", "htmx", "postgres", "soroban", "stellar"]
stars: 6
forks: 69
openIssues: 141
closedIssues: 194
watchers: 0
contributors: 56
recentReleases: 0
createdAt: "2026-11-08T10:24:42Z"
lastCommitAt: "2026-12-22T12:59:36Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 64
maintainers: ["khaylebfortune", "Ennyblack", "helloworld1-star"]
openGraphImageUrl: "https://opengraph.githubassets.com/64c5b6a9350bed51f4bb92bf6f06b0880ad81ad730d37635a6c83cd4680b58a6/sorotrail/SoroVista"
---

# SoroVista

A contract explorer and event-data UI for the Stellar/Soroban network.

Stellar's existing explorers show transactions and payments well. What they do
not show well is **decoded Soroban contract event data** — what a contract
actually emitted, with human-readable topics and values, browsable and
filterable. SoroVista is a focused, self-hostable explorer for exactly that.

Point it at a network, and browse contracts, inspect their decoded events, and
filter across them in a small server-rendered web UI. Everything the UI shows is
also available as JSON, so SoroVista doubles as a queryable API.

```
                    ┌──────────────┐
 Stellar RPC ──────▶│              │
 (standalone)       │  SoroVista   │──▶ web UI + JSON API
 SoroTrail API ────▶│              │
 (upstream)         └──────────────┘
```

## Two operating modes

SoroVista reads events through a single `EventSource` interface with two
implementations, selected by `SOURCE_MODE`. Everything above that interface —
the web UI and the whole JSON API — behaves identically either way.
