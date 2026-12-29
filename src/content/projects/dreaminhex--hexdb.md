---
repo: "dreaminhex/hexdb"
name: "hexdb"
description: "HexDB: an encrypted, replicated database for JSON documents and files, in one Rust binary. SQL, GraphQL, vector search, MCP. https://hexdb.app"
readmeQualityOk: true
url: "https://github.com/dreaminhex/hexdb"
homepage: "https://hexdb.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["database", "document-database", "encryption", "graphql", "hexdb", "mcp", "replication", "rust", "self-hosted", "sql"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2025-05-08T22:52:52Z"
lastCommitAt: "2026-12-29T00:16:26Z"
lastReleaseAt: "2026-10-29T22:21:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 89
maintainers: ["dreaminhex"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/980300413/380c20d7-0f3f-44bb-958d-f8c98f5579ec"
fundingLinks: ["GITHUB:https://github.com/dreaminhex"]
discussionCount: 0
---

# HexDB

HexDB is a document database written in Rust. Documents are JSON, grouped into collections called tessellations, and served over REST, GraphQL, gRPC and SQL (queries and deletes) from a single binary that also hosts an admin UI. It also stores files of any kind, with their metadata indexed for search. Several HexDB servers (hexes) form a lattice: one Overseer takes writes, and the others replicate its data, serve reads, and take over if it fails.

The [technical manual](https://github.com/dreaminhex/hexdb/blob/HEAD/MANUAL.md) covers every feature in depth, including how the storage engine, encryption, replication and indexes work.

**[Try the live playground](https://hexdb.app/playground)**: a real HexDB lattice in your browser, nothing to install.
