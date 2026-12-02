---
repo: "crajah/post-graph"
name: "post-graph"
description: "High-performance PostgreSQL-backed graph database library supporting multi-tenant realms, schema-per-realm, shadow auditing, and append-only data history."
readmeQualityOk: true
url: "https://github.com/crajah/post-graph"
homepage: "https://crajah.github.io/post-graph/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["asyncpg", "graph", "graph-database", "knowledge-graph", "multi-tenant", "opencypher", "pgvector", "postgresql", "python", "sqlalchemy"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-25T09:25:00Z"
lastCommitAt: "2026-12-01T23:50:54Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 43
maintainers: ["crajah"]
openGraphImageUrl: "https://opengraph.githubassets.com/401000f9419323df3a12801bd55a3e1b9022a3c0dd968850e6ee37e66a9fe922/crajah/post-graph"
fundingLinks: ["GITHUB:https://github.com/crajah"]
---

# post-graph: PostgreSQL-Backed Graph Database Library

**PostgreSQL is already a graph database.** A property graph is two kinds of table — vertices with a JSONB payload, and edges with a from, a to and a type — and PostgreSQL already has the rest: recursive CTEs to walk it, triggers to audit it, schemas to isolate tenants, pgvector for embeddings. `post-graph` is the Python API over that.
