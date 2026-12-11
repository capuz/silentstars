---
repo: "danielsimonjr/MemoryJS"
name: "MemoryJS"
description: "A TypeScript knowledge graph library for managing entities, relations, and observations with advanced search capabilities, hierarchical organization, and multiple storage backends."
readmeQualityOk: true
url: "https://github.com/danielsimonjr/MemoryJS"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-01-11T00:52:30Z"
lastCommitAt: "2026-12-11T19:59:58Z"
lastReleaseAt: "2026-09-13T15:57:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 75
maintainers: ["danielsimonjr", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7492dd08a49f43f1b0534bb7d042a5a2a25ec16362a5ff2330bac561735d7a1/danielsimonjr/MemoryJS"
---

# MemoryJS

A TypeScript knowledge-graph library for AI agents and applications that need structured long-term memory.
Entities, relations and observations are stored on JSONL, SQLite or (optionally) PostgreSQL. On top sit search
(BM25, TF-IDF, fuzzy, semantic, hybrid, temporal, LLM-planned), graph algorithms, bitemporal versioning, RBAC, an
Agent Memory System, and the experimental Recursa skill and learning harness.

Runtime: Node.js 22.16.0 or later. Development: Bun 1.4.2 or later.
The CLI is `memory` (or `memoryjs`): `bunx --package @danielsimonjr/memoryjs memory --help`.

> Powers [@danielsimonjr/memory-mcp](https://www.npmjs.com/package/@danielsimonjr/memory-mcp), a Model Context
> Protocol server. The library and the MCP server share one core; this package is published separately.
