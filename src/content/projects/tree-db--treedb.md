---
repo: "tree-db/treedb"
name: "treedb"
description: "Pure-Go embedded & server database engine for KV, documents, SQL, full-text, vector & columnar analytics (treedb.dev)"
readmeQualityOk: true
url: "https://github.com/tree-db/treedb"
homepage: "https://treedb.dev"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 16
closedIssues: 204
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-13T21:15:01Z"
lastCommitAt: "2026-12-16T16:22:38Z"
lastReleaseAt: "2026-12-16T14:10:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 65
maintainers: ["snissn"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b46dfb0e3f6f743e6cd370fff7312c334057aac54dc2343807e36097f816dd2/tree-db/treedb"
---

# TreeDB

> **Pre-Alpha Developer Preview (`v0.1.x`):** TreeDB is under active development. On-disk storage formats and public APIs may change between pre-alpha releases without binary backward-compatibility guarantees. For logical collection migrations between versions, use `treedb collections-export-jsonl` and `treedb collections-import-jsonl`.

**TreeDB** (`module treedb.dev`) is a 100% pure-Go (`CGO_ENABLED=0`), MIT-licensed embedded and server database engine unifying key-value storage, document collections, SQL, BM25 full-text search, HNSW/SQ4 vector search, columnar analytics, and HTTP 206 `Range` / S3 object-storage snapshots in one binary.
