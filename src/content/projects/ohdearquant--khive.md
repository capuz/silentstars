---
repo: "ohdearquant/khive"
name: "khive"
description: "khive is a system of records and operations for agent-native organizations"
readmeQualityOk: true
url: "https://github.com/ohdearquant/khive"
homepage: "https://www.khive.ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["ai-agents", "context-engineering", "harness", "knowledge-graph", "rust", "sparql", "mcp", "embeddings", "ontology", "semantic-search"]
stars: 34
forks: 6
openIssues: 295
closedIssues: 2737
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-07T01:30:30Z"
lastCommitAt: "2026-12-03T02:58:30Z"
lastReleaseAt: "2026-08-14T19:26:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 44
maintainers: ["khive-fleet[bot]", "ohdearquant", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8098b2b1191dc89f46156293c8cf2ea427d1d182df56f074adb6cbee150a03e4/ohdearquant/khive"
---

# khive

**[Documentation](https://ohdearquant.github.io/khive/)** &middot; **[Discord](https://discord.gg/JDj9ENhUE8)**

Vector search finds similar text. A knowledge graph finds _structure_: lineages, dependencies,
contradictions, gaps. khive gives your research agent a typed, queryable graph that grows as it
works. Read a paper and entities and edges fall out. Make a connection and it's traversable
immediately. Come back next session and the graph remembers what you built.

There's no Neo4j to run and no separate SPARQL endpoint to deploy. It's SQLite on disk and MCP over
stdio.

khive also runs hosted, as memory and a knowledge graph your agents reach over MCP:
https://khive.ai/?utm_source=github&utm_campaign=khive-readme

## Install

With a Rust toolchain ([rustup](https://rustup.rs)), install the `kkernel` binary from crates.io:

```bash
cargo install kkernel --locked
```

The first build compiles about 330 crates, so expect it to take several minutes.

Add khive to `.mcp.json` in your project:

```json
{ "mcpServers": { "khive": { "command": "kkernel", "args": ["mcp"] } } }
```

Or, to make it available in every project with Claude Code:
