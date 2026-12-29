---
repo: "openexch/core"
name: "core"
description: "Order and ledger core of an open-source exchange: order lifecycle, pre-trade risk checks, holds and settlement in one replicated state machine. Java 21, Aeron Cluster."
readmeQualityOk: true
url: "https://github.com/openexch/core"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["aeron", "aeron-cluster", "crypto-exchange", "exchange", "java", "ledger", "order-management", "raft", "risk-management", "settlement"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 15
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-07-09T23:49:37Z"
lastCommitAt: "2026-12-29T17:37:45Z"
lastReleaseAt: "2026-12-20T09:38:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 66
maintainers: ["emrebulutlar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/818911f2671cb821a4832006d37a32a2a6386e8b74beab75a92491c1f164ab4c/openexch/core"
---

# core

The order and ledger core of Open Exchange: one Java Aeron Cluster service that runs the order lifecycle, risk checks, holds and the money ledger (balances, holds, settlement) as a deterministic, replicated state machine.

Status: nightly prerelease. Not for production use.

User documentation (architecture, configuration, operations): https://openexchange.dev/docs

## Trade binding compatibility

This build requires member generation **g10.0** and a fresh genesis ID, cluster directory and archive. It keeps match entries
that were reported and not read across start checks (see Start check), which a g9 member forgets, and after a stop of the whole core it opens only with an operator's pass: the two would apply one log
differently and cannot share a cluster, log or snapshot. It reads money schema 15 and money journal version 3 only. A
market can be added while the exchange runs (see Adding a market while running), and one account can be locked against
withdrawals and new orders (see Locking one account).
