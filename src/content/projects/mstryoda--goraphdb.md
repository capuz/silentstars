---
repo: "mstrYoda/goraphdb"
name: "goraphdb"
description: "A graph database provides Cypher query, fluent builder and management UI implemented in Golang."
readmeQualityOk: true
url: "https://github.com/mstrYoda/goraphdb"
homepage: "http://goraphdb.com/"
language: "Go"
languages: ["Go", "HTML"]
languagePcts: [54, 40]
topics: ["database", "golang", "graph", "graph-db", "nosql", "nosql-database"]
stars: 110
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-06T08:50:30Z"
lastCommitAt: "2026-12-04T19:39:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 45
undervaluedScore: 21
maintainers: ["mstrYoda"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4574d7ed60ecc5358ff083cc2ada764c181b4070cddb1d7508c3a54a2d7bbf7/mstrYoda/goraphdb"
---

# GraphDB

A high-performance, embeddable graph database written in Go. Built on top of [bbolt](https://github.com/etcd-io/bbolt) (B+tree key-value store), it supports concurrent queries, secondary indexes, optional hash-based sharding, and a subset of the Cypher query language — all in a single dependency-free binary.

## Features

- **Directed labeled graph** — nodes and edges with arbitrary JSON-like properties  
  `alice ---follows---> bob`, `server ---consumes---> queue`
- **Node labels** — first-class `:Person`, `:Movie` labels with dedicated index and Cypher support (`MATCH (n:Person)`)
- **Concurrent reads** — fully parallel BFS, DFS, Cypher, and query-builder calls via MVCC
- **50 GB+ ready** — bbolt memory-mapped storage with configurable `MmapSize`
- **Graph algorithms** — BFS, DFS, Shortest Path (unweighted & Dijkstra), All Paths, Connected Components, Topological Sort
- **Fluent query builder** — chainable Go API with filtering, pagination, and direction control
- **Secondary indexes** — O(log N) property lookups with auto-maintenance on single writes
- **Composite indexes** — multi-property indexes for fast compound lookups (`CreateCompositeIndex("city", "age")`)
-…
