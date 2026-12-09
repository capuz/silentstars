---
repo: "kokizzu/hatrie_cache"
name: "hatrie_cache"
description: "Distributed memcache using HAT-Trie"
readmeQualityOk: true
url: "https://github.com/kokizzu/hatrie_cache"
language: "Go"
languages: ["Go"]
languagePcts: [83]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2019-06-07T09:13:47Z"
lastCommitAt: "2026-12-09T17:12:16Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 76
maintainers: ["kokizzu"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d1866e6b2d53c242d100c2ffd6605dade949292fdae6a30f11e44c54efc96b6/kokizzu/hatrie_cache"
---

# hatrie_cache

Hatrie Cache is an In-memory cache and data-structure server built around a C
HAT-trie. It provides typed cache values, TTLs, snapshots/backups, optional
durable storage, replication, HTTP/2 and gRPC APIs, and an opt-in monitoring
server. It is intended for controlled deployments; review the operations and
security guidance before exposing it on a network.

## Start Here

- Clean finished generic Go build temp directories with `make cleanup-go-build-preview` followed by `make cleanup-go-build`; active Hatrie worktrees are never selected.
- Read immutable backup parts without restoring them: [C240_READ_ONLY_BACKUP_ATTACHMENT.md](https://github.com/kokizzu/hatrie_cache/blob/HEAD/C240_READ_ONLY_BACKUP_ATTACHMENT.md), including object-store streaming and local Pebble checkpoint access.
- Opt-in Tarantool-style health-aware failover route caching with generation fencing: [TT003_FAILOVER_ROUTE_CACHE.md](https://github.com/kokizzu/hatrie_cache/blob/HEAD/TT003_FAILOVER_ROUTE_CACHE.md), with lookup measurements in [BENCHMARK.md](https://github.com/kokizzu/hatrie_cache/blob/HEAD/BENCHMARK.md#tt-003-failover-route-cache).
