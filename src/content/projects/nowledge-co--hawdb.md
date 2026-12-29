---
repo: "nowledge-co/hawdb"
name: "hawdb"
description: "the open-source Context/Knowledge Layer Database"
readmeQualityOk: true
url: "https://github.com/nowledge-co/hawdb"
homepage: "https://hawdb.ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["memory-database", "graph", "graph-algorithms", "graph-database", "embodied-ai", "embodied-context"]
stars: 255
forks: 19
openIssues: 97
closedIssues: 956
watchers: 0
contributors: 16
recentReleases: 7
createdAt: "2026-07-14T07:09:28Z"
lastCommitAt: "2026-12-29T11:58:12Z"
lastReleaseAt: "2026-10-18T08:28:35Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 33
maintainers: ["Icemap", "hawkingrei", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c36755c37f6811e95b68c95b4315d916fb95da6656a7c23604c3ec1fc87f2c51/nowledge-co/hawdb"
---

# <img src="https://raw.githubusercontent.com/nowledge-co/hawdb/HEAD/docs/images/hawdb-mark.svg" alt="" width="40" height="41" align="absmiddle"> HawDB

HawDB is an AI-native embedded database for agents. It keeps the facts an agent reasons over — entities, relationships, documents, and events — in one crash-safe process, returns them as bounded context, and gives each agent its own durable branch to work in.

- **Context layer.** Graph structure, relational rows, lexical search, and vector search share one engine. A retrieval request takes search candidates, filters them, walks the authorized graph, reranks with a typed score, and hydrates the result from the canonical snapshot. See [Context, in one pipeline](#context-in-one-pipeline).
- **Built for agent workloads.** Agents talk to the database through parameterized Cypher and SQL. Every read has an explicit row and payload budget, and an over-budget request fails instead of returning a silently truncated answer. A read transaction pins one published snapshot, so a multi-step plan sees one consistent state.
- **Branches for agents.** A copy-on-write branch costs metadata and an empty WAL, not a copy of the data.
