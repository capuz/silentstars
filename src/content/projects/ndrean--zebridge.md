---
repo: "ndrean/ZeBridge"
name: "ZeBridge"
description: "A bidirectional, local-first sync engine between Postgres and edge SQLite/PGLITE/Postgres/DuckDB clients over NATS"
readmeQualityOk: true
url: "https://github.com/ndrean/ZeBridge"
homepage: "https://bridge.zebridge.eu/demo"
language: "Zig"
languages: ["Zig", "Python"]
languagePcts: [40, 37]
topics: ["natsio", "zig", "local-first", "change-data-capture", "postgresql", "duckdb", "database"]
stars: 47
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2025-11-27T16:45:23Z"
lastCommitAt: "2026-12-29T10:30:07Z"
lastReleaseAt: "2026-10-15T10:15:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["ndrean"]
openGraphImageUrl: "https://opengraph.githubassets.com/a551b6894905afe380381f92a1a0a1fa5c4ec6545a2cc8652e3582e18e191a97/ndrean/ZeBridge"
discussionCount: 1
---

# ZeBridge

**Local PostgreSQL replicas for apps and services, over NATS.**

 [](https://opensource.org/licenses/Apache-2.0) [](https://github.com/ndrean/zebridge/blob/main/TEST_SCENARIOS.md)

ZeBridge keeps a local database on each device, queues writes while it is offline, and synchronizes through NATS when it reconnects. PostgreSQL remains authoritative: it applies the rules, resolves conflicting writes, and returns a verdict to the app.

The client library provides one interface to read the local replica, submit mutations, and query remote responders such as routing or analytics services. Optional regional NATS leaves serve snapshot caches near devices and host those services.

**Strongest use cases:** B2B operational apps, where each customer organisation is a tenant (a column in your schema) whose devices share a working dataset: field teams, fleets, depots, sites. They keep working on poor connections or while a team is cut off, and every write still ends with an authoritative decision from PostgreSQL. It is not built for consumer (B2C) apps with one tenant per user.
