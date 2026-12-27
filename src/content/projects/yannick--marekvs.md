---
repo: "yannick/marekvs"
name: "marekvs"
description: "replicated database server that speaks REDIS protocol"
readmeQualityOk: true
url: "https://github.com/yannick/marekvs"
homepage: "https://www.marekvs.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["json", "keyvaluestore", "protobuf", "redis", "resp", "rust"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-07-02T20:55:31Z"
lastCommitAt: "2026-12-27T15:40:42Z"
lastReleaseAt: "2026-12-09T01:17:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 56
maintainers: ["yannick"]
openGraphImageUrl: "https://opengraph.githubassets.com/4abfac27736a731c9c9f7192eab8a85664b514b1aa2dd1881be653bbaa9b13db/yannick/marekvs"
---

AP by design · coordination-free · disk-native · Kubernetes-native

---

A distributed key-value database server with a Redis-compatible API, written
in Rust. AP by design (eventually consistent, coordination-free), disk-native
via the [ondaDB](https://github.com/yannick/ondadb) LSM engine — no in-memory dataset.

- **Redis protocol**: RESP2 + RESP3, strings / hashes / sets / sorted sets /
  lists / streams / pub-sub / JSON documents ([coverage matrix](https://github.com/yannick/marekvs/blob/HEAD/design/03-redis-api.md))
- **Convergent replication**: hybrid logical clocks + per-element ORSWOT
  merges; concurrent `SADD`s on different nodes both survive, deletes never
  resurrect ([data model](https://github.com/yannick/marekvs/blob/HEAD/design/02-data-model.md))
- **JSON documents** (`JSON.*`): the full RedisJSON v2 surface stored as a
  per-path CRDT — concurrent editors on different nodes merge structurally
  instead of clobbering whole documents ([JSON](https://github.com/yannick/marekvs/blob/HEAD/design/16-json.md))
- **Document comparison** (`DIFF.*`, experimental): immutable snapshots,
  independent move/edit suggestions, replicated review decisions, three-way
  merges, and…
