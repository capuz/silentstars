---
repo: "KLR-Pattern/nexusx"
name: "nexusx"
description: "Build applications for Human and AI."
readmeQualityOk: true
url: "https://github.com/KLR-Pattern/nexusx"
homepage: "https://klr-pattern.github.io/nexusx/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["graphql", "mcp", "sqlmodel", "ai", "autobuild"]
stars: 11
forks: 4
openIssues: 0
closedIssues: 57
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-05T01:08:23Z"
lastCommitAt: "2026-12-14T09:37:36Z"
lastReleaseAt: "2026-03-12T11:48:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 68
maintainers: ["allmonday"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0a6198b9a6dbe1c5ece8d7d0e14b62d35f4ce9baaee01fb1eb95e3ba599d84d/KLR-Pattern/nexusx"
---

# nexusx

> **A framework for building MCP-first, Agent-first applications — declare
> your SQLModel entities once; MCP, GraphQL, REST, CLI, and a TypeScript
> SDK all derive from that single model.**

nexusx is a Python framework for building **MCP-first, Agent-first
applications** on SQLModel. You declare entities + relationships,
`DefineSubset` DTOs, and use-case methods; nexusx derives every delivery
protocol from that one model — sharing one DataLoader-backed query graph
(N+1-proof) and the same typed DTOs everywhere. Its specialty: **APIs that
agents understand easily** — an agent can always see what data exists,
explore the API piece by piece, and fetch only the fields it needs, so the
context window is spent on your data, not on decoding the interface.

What it removes: in a typical FastAPI + SQLModel app you re-declare the same
data shape for each transport — response models, GraphQL types, MCP tool
schemas, CLI arguments. nexusx collapses those re-declarations into one.
