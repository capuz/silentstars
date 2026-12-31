---
repo: "juspay/streamgres"
name: "streamgres"
description: "A subscription-native sync engine for PostgreSQL."
readmeQualityOk: true
url: "https://github.com/juspay/streamgres"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 245
forks: 14
openIssues: 15
closedIssues: 8
watchers: 2
contributors: 20
recentReleases: 0
createdAt: "2026-10-07T17:34:18Z"
lastCommitAt: "2026-12-30T14:04:23Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 76
undervaluedScore: 22
maintainers: ["aniket-agrawal", "KushagarGoel1", "sprihaanand-juspay"]
openGraphImageUrl: "https://opengraph.githubassets.com/3709a1b9e228c26d2ad57e6398477d3fcb25e0e9cddf4ccc9f0ec26b074af294/juspay/streamgres"
discussionCount: 7
---

# Streamgres

**A subscription-native sync engine for PostgreSQL.** Clients subscribe to SQL
queries over a WebSocket and keep receiving the *delta*: the rows that entered,
left or changed in their result, as soon as the change commits. No polling, no
re-running queries.

Every subscription is an incrementally maintained view. Each committed change
is routed to exactly the views it affects, at a cost that depends on how many
conditions the write matches, not on how many subscriptions exist.

```text
clients                       Streamgres                             PostgreSQL
  │                              │                                        │
  ├─ subscribe(SQL) ────────────>│                                        │
  │                              ├─ initial read at a consistent snapshot>│
  │<─ initial rows ──────────────┤                                        │
  │                              │<──── committed changes (logical ───────┤
  │                              │      replication, commit order)        │
  │                              ├─ which subscriptions does this touch?  │
  │<─ delta: rows added/removed ─┤                                        │
```
