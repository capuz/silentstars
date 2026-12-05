---
repo: "SamuelSupe/graphdb"
name: "graphdb"
description: "Local-disk, multi-tenant property graph database in Go with standalone or Share-Nothing Raft, tenant sharding, GraphQL/GQL, and S3 snapshot backups."
readmeQualityOk: true
url: "https://github.com/SamuelSupe/graphdb"
homepage: "https://samuelsupe.github.io/graphdb/"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["distributed-systems", "golang", "gql", "graph-database", "graphql", "knowledge-graph", "multi-tenant", "parquet", "property-graph", "s3"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-22T14:31:28Z"
lastCommitAt: "2026-12-05T12:28:07Z"
lastReleaseAt: "2026-08-28T16:26:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 50
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c2c4a86c962ffa7ead7f54ff2939c3f6a6ec9b017ec08e0ea5d1c64c01de280a/SamuelSupe/graphdb"
---

# GGraphDB

**A multi-tenant property graph database, with a built-in management console.**

[简体中文](https://github.com/SamuelSupe/graphdb/blob/HEAD/README.zh-CN.md) · [Stable download](https://github.com/SamuelSupe/graphdb/releases/tag/v2.7.3) · [Documentation](https://github.com/SamuelSupe/graphdb/blob/HEAD/docs/README.md) · [Release notes](https://github.com/SamuelSupe/graphdb/blob/HEAD/release/local-disk.md)

Manage entities, relationships and source-governed ingestion; query the graph with
JSON DSL or GraphQL. Start with one process and one local disk. Add independent
Raft replicas for high availability or tenant-sharded Raft groups for horizontal
expansion. Object storage and PostgreSQL are not required at runtime; S3-compatible
storage is optional for snapshot backups.

[Start](#start) · [Write and query](#write-and-query) · [Choose a deployment](#deployment-options) · [Validation](#validation-and-limits)

## Releases

**[2.7.3](https://github.com/SamuelSupe/graphdb/releases/tag/v2.7.3)** hardens Raft apply and backpressure, graph and query execution, and Go SDK stream closure.
