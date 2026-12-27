---
repo: "postrust/postrust"
name: "postrust"
description: "A PostgREST-inspired REST/GraphQL API for PostgreSQL, written in Rust"
readmeQualityOk: true
url: "https://github.com/postrust/postrust"
homepage: "https://postrust.org/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["graphql", "graphql-api", "graphql-server", "hasura", "hasura-graphql", "hasura-graphql-engine", "high-performance", "postgres", "postgresql", "postgrest"]
stars: 57
forks: 9
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2025-12-26T09:07:33Z"
lastCommitAt: "2026-12-27T12:44:28Z"
lastReleaseAt: "2026-10-10T10:28:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 55
maintainers: ["bhanuc", "thisismydesign"]
openGraphImageUrl: "https://opengraph.githubassets.com/46648477656d873d6d17d83b957d8ee264ea0a363a779394e7ce7f578bae1cca/postrust/postrust"
---

# Postrust

**A PostgREST-inspired REST API for PostgreSQL, written in Rust**

[Features](#features) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Deployment](#deployment) • [Contributing](#contributing)

---

## What is Postrust?

Postrust is one Rust binary that serves a PostgreSQL schema as a REST API in PostgREST's dialect and a GraphQL API in Hasura's, with an opt-in Apollo Federation v2 subgraph mode. Filtering, pagination, embedding, full CRUD, JWT and row-level security come from the schema; nothing is written per table. It runs as a server, in a container, on AWS Lambda, or -- the REST API -- in a Cloudflare Worker.

**Why Postrust?**
