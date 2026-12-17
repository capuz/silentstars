---
repo: "visorcraft/MongrelDB-V"
name: "MongrelDB-V"
description: "Pure V client for MongrelDB - embedded and server database with SQL, vector search, full-text search, and AI-native retrieval"
readmeQualityOk: true
url: "https://github.com/visorcraft/MongrelDB-V"
homepage: "https://www.mongreldb.com"
language: "V"
languages: ["V"]
languagePcts: [100]
topics: ["database", "embedded-database", "full-text-search", "mongreldb", "sql", "vector-search", "vlang"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-10T19:40:31Z"
lastCommitAt: "2026-12-17T11:27:16Z"
lastReleaseAt: "2026-07-24T15:54:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 23
maintainers: ["visorcraft"]
openGraphImageUrl: "https://opengraph.githubassets.com/5fc61773c50c4f0367f335db204e92d91927789cb8a96b18e192acb45fa52784/visorcraft/MongrelDB-V"
---

No external dependencies - built on the standard library <code>net.http</code>. The API mirrors the MongrelDB PHP and Go clients.

## Package

| Surface | Module | Install |
|---|---|---|
| V client | `mongreldb` | drop `mongreldb/mongreldb.v` into your module path |

## Requirements

- **V (weekly release)** - this client uses `x.json2` for typed JSON
- A running [`mongreldb-server`](https://github.com/visorcraft/MongrelDB) daemon

## What It Provides

- **Typed CRUD** over the Kit transaction endpoint: `put` (with optional idempotency keys for safe retries) and `delete_by_pk`, plus batched `put`/`delete`/`delete_by_pk` and `upsert`-style insert-or-update.
- **Fluent query builder** that pushes conditions down to the engine's specialized indexes for sub-millisecond lookups: bitmap equality/IN, learned-range, null checks, FM-index full-text search, HNSW vector similarity (`ann`), and sparse vector match. Friendly aliases (`column` -> `column_id`, `min`/`max` -> `lo`/`hi`) are translated to the server's on-wire keys.
