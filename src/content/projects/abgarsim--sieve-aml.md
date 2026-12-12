---
repo: "AbgarSim/sieve-aml"
name: "sieve-aml"
description: "Open-source sanctions and AML screening: 35+ official lists, nightly database and dashboard"
readmeQualityOk: true
url: "https://github.com/AbgarSim/sieve-aml"
homepage: "https://sieveaml.org"
language: "Java"
languages: ["Java"]
languagePcts: [83]
topics: ["aml", "compliance", "java", "kyc", "sanctions", "sanctions-compliance", "sanctions-screening", "watchlist", "fintech", "agents"]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-28T15:03:44Z"
lastCommitAt: "2026-12-12T18:45:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["AbgarSim", "basilemaster"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a618517d51f4fbc8c814c8bbd38889906df03b99f6b4a3c9396cb8b4b3f2447/AbgarSim/sieve-aml"
---

**Open-source sanctions and risk-data screening platform.** A free, open alternative to commercial watchlist screening solutions. Sieve fetches sanctions, export-control, debarment, wanted-person and politically exposed person (PEP) lists from the bodies that publish them, normalizes them into one entity model with relations and provenance, and screens names against them through a CLI, two REST servers and a public dashboard.

## Project status

| Area | State |
|------|-------|
| Data coverage | 45 list sources, 44 fetched nightly (Ukraine waits on an API key); roadmap Phase 1 complete |
| Matching | Exact, Jaro-Winkler, Double Metaphone and token engines on one transliterating name key; cross-list entity resolution in the published snapshot |
| Storage | In memory (Vert.x server, CLI); PostgreSQL system of record with first-seen and last-seen per value (Spring Boot server) |
| Interfaces | CLI, REST API (two servers), entity import and export in an open JSON-lines format, public dashboard |
| Measured | Throughput, latency, memory and a labelled matching evaluation on the real lists: see [Performance and accuracy](#performance-and-accuracy) |
