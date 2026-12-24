---
repo: "Davasny/staystate"
name: "staystate"
description: "Modern TypeScript state machines with first class persistency support."
readmeQualityOk: true
url: "https://github.com/Davasny/staystate"
homepage: "https://www.npmjs.com/package/machin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["machine", "psql", "redis", "sqlite", "state"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-05T19:48:37Z"
lastCommitAt: "2026-12-23T21:56:33Z"
lastReleaseAt: "2026-01-06T16:49:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 57
maintainers: ["Davasny", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a42bea150c9b4bce33bc0e10451c885793d76eff9da7c126c0c9c2f5ca833c51/Davasny/staystate"
---

# staystate

TypeScript state machines with built-in persistence.

---

State machines are great for modeling complex workflows. But persisting them usually means gluing together a state machine library, a database layer, and custom sync logic.

staystate handles both. Define your machine, pick a storage adapter, and your state transitions are automatically persisted. No manual saves.

## Features

- Awaitable by design
- Postgres, SQLite, and Redis adapters included
- Full TypeScript inference for states, events, context, and event payloads
- Optimistic concurrency: stale actors fail with `ActorConflictError` instead of overwriting newer state

## Installation

```bash
npm install staystate
```
