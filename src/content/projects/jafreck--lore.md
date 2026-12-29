---
repo: "jafreck/Lore"
name: "Lore"
description: "Code intelligence MCP for AI Agents"
readmeQualityOk: true
url: "https://github.com/jafreck/Lore"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-agents", "code-intelligence", "lsp", "mcp", "model-context-protocol", "scip", "sqlite", "static-analysis", "typescript"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 137
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-25T23:06:35Z"
lastCommitAt: "2026-12-29T17:40:43Z"
lastReleaseAt: "2026-03-10T02:47:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 67
maintainers: ["jafreck", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce89d273417f9d5e96110d562c234f1290d693c2a7046c7f5c1c13a11c2b8a47/jafreck/Lore"
---

# Lore

**Simple, deterministic, SCIP-native code intelligence for AI agents and developers.**

Lore batch-indexes an entire codebase via [SCIP](https://github.com/sourcegraph/scip) into a portable SQLite database and exposes exact, deterministic answers about any symbol, where it is defined, and how it relates to other symbols — through both a **TypeScript library API** and a **6-tool MCP server** (stdio or loopback Streamable HTTP).

See [docs/architecture.md](https://github.com/jafreck/Lore/blob/HEAD/docs/architecture.md) for the schema, indexing pipeline, and incremental-readiness design.

## Prerequisites & installation

- Node.js 22.23.4 or newer.
- SCIP indexers for the languages you want structural coverage for (installable via `lore install-scip`, or bring your own `.scip` files with `--scip`).

```bash
npm install @jafreck/lore
```
