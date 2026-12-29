---
repo: "api-evangelist/kin-score"
name: "kin-score"
description: "The Kin Score — the API Evangelist API rating system: schema, versions, and changes."
readmeQualityOk: true
url: "https://github.com/api-evangelist/kin-score"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [41, 40]
stars: 6
forks: 4
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-23T13:33:19Z"
lastCommitAt: "2026-12-29T11:26:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 48
maintainers: ["kinlane"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa509ff8359e615aa9257bc2e25203ba994369b3424a04dc5acc0528215d3223/api-evangelist/kin-score"
---

---

The **Kin Score** is the API Evangelist rating: a 0–100 composite that answers one question —
*how ready is this API to be discovered, understood, adopted, and operated, by a developer today and
an agent tomorrow, without a sales call?* Every input is a **public, machine-checkable signal** a
provider chose to publish or chose to leave out. No human quietly adds or removes points; the score
is reproducible and citable.

It is computed across the API Evangelist network and surfaced on [APIs.io](https://apis.io) and
[providers.apievangelist.com](https://providers.apievangelist.com). This repository is the **canonical
documentation** of the scoring system — its schema, its versions, and its changes. The operational
rubric and scorer live in the `api-search` repository; the versioned snapshots here are the published
record.

## The model

The Kin Score has four parts. Only the first is the headline 0–100 composite; **Agent Readiness** and
**Accountability** are standalone scores displayed beside it, never blended into it. Cutting across
all of them, from 0.6, is **provenance** — the question of who published the artifact being scored.
