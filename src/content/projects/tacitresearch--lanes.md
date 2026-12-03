---
repo: "tacitresearch/lanes"
name: "lanes"
description: "Lanes: an extended standard library and concurrent runtime for Lean 4"
readmeQualityOk: true
url: "https://github.com/tacitresearch/lanes"
language: "Lean"
languages: ["Lean"]
languagePcts: [95]
stars: 29
forks: 3
openIssues: 46
closedIssues: 277
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-11-26T06:24:08Z"
lastCommitAt: "2026-12-03T02:51:48Z"
lastReleaseAt: "2026-12-02T08:53:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 46
maintainers: ["nathanrs", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/37089b08722d6e9fb026113c7d3d514354e00d325c742b8adedeeea02f5a76d0/tacitresearch/lanes"
---

# Lanes

**Full-stack, formally verified web applications in Lean 4.**

Lanes is a web framework, database layer, and verified runtime for Lean 4. You write your
application's tables, `SERIALIZABLE` transactions, typed HTML views, and routes as pure Lean
code, and Lanes runs them on a native per-core event-loop server backed by PostgreSQL or SQLite
— with outbox jobs, live-updating routes, auth, WebSockets, S3, and Redis built in.

Because your logic is pure and deterministic, the **exact code you deploy** is checked by a
counterexample finder (`FindDb`), explored by a model checker (`Check.Search`), and proved
correct with Lean's kernel (`txn_wp`) — no separate spec language, no runtime ORM magic, and
no TypeScript build step.

It is built for software that agents write and people must be able to trust: an agent can write
code faster than anyone can review it, so business invariants, authorization rules, and schema
migrations are machine-checked alongside the code that runs.

> Status: early preview (`0.0.3`, actively reshaping toward `0.1`). See [Status](#status).
