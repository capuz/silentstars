---
repo: "formosa-ventures/arneb"
name: "arneb"
description: "A Trino alternative built in Rust. Distributed SQL query engine for federated queries across heterogeneous data sources. PostgreSQL & Trino wire compatible."
readmeQualityOk: true
url: "https://github.com/formosa-ventures/arneb"
homepage: "https://arneb.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 15
forks: 2
openIssues: 18
closedIssues: 114
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-03-01T08:29:08Z"
lastCommitAt: "2026-12-29T14:36:29Z"
lastReleaseAt: "2026-11-20T13:20:42Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 69
maintainers: ["jackypan1989", "bochengyang", "AndyZhang7516"]
openGraphImageUrl: "https://opengraph.githubassets.com/64ce61c6e4b65ee5ebd283e4669013c02d9bc002fee6d590ff83815bd496bc21/formosa-ventures/arneb"
---

# Arneb

**Arneb is a SQL query engine written in Rust. It speaks Trino's SQL and
runs the same engine at four sizes: inside your program, as a command on
your laptop, as one server, or as a cluster that federates a data lake with
PostgreSQL, MySQL and ClickHouse.**

It started as a single question: what would Trino look like without the JVM?
It got its answer in three phases.

| | Phase 1 — **one node** | Phase 2 — **many nodes** | Phase 3 — **a team, and beyond** |
|---|---|---|---|
| **Goal** | A correct SQL engine in one process | Distribute it, finish the SQL, beat Trino | Make it safe to share, federate it, put it everywhere |
| **Built** | Parser, planner, Arrow executor, file connectors, PostgreSQL wire protocol | Streaming execution, Flight RPC, coordinator/workers, joins, optimizer, 94 functions, subqueries, windows | Memory limits, auth, access control, PostgreSQL and MySQL federation, failure handling, Kubernetes, HTTP API + MCP, embedded crate, `arneb sql`, `arneb mcp` |
