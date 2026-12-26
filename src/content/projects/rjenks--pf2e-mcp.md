---
repo: "rjenks/pf2e-mcp"
name: "pf2e-mcp"
description: "An MCP server for building Pathfinder 2nd Edition Remastered characters together with an AI assistant."
readmeQualityOk: true
url: "https://github.com/rjenks/pf2e-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 4
openIssues: 30
closedIssues: 121
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-08-12T00:24:36Z"
lastCommitAt: "2026-12-26T23:40:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 63
maintainers: ["rjenks", "Valtarien"]
openGraphImageUrl: "https://opengraph.githubassets.com/e356c5e7422d429b951b1081968b6449f3476d3c4585253b1b747723d42154d5/rjenks/pf2e-mcp"
---

# pf2e-mcp

An MCP server for building Pathfinder 2nd Edition Remastered characters
together with an AI assistant. Rather than relying on the assistant's own
memory of the rules — which is often incomplete or out of date — it looks
everything up in a local, structured database built from the official
rules data.

That local database also means your AI assistant doesn't need to search
the web or query sites like Archives of Nethys just to answer a rules
question. That keeps character-building conversations fast and
token-efficient, and keeps traffic off those free community resources.

It exposes three tool namespaces over a single local SQLite database:
