---
repo: "RevinFedor/docs_search_mcp"
name: "docs_search_mcp"
description: "MCP server for semantic project documentation routing"
readmeQualityOk: true
url: "https://github.com/RevinFedor/docs_search_mcp"
homepage: "https://f9922.dev/cases/docs-search"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-14T10:31:53Z"
lastCommitAt: "2026-12-29T11:27:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 17
maintainers: ["RevinFedor"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f855da281293c586ac867a66c8e88fad08abfe975bf2ad1430038f77db98add/RevinFedor/docs_search_mcp"
---

# docs_search MCP v2

A zero-dependency [Model Context Protocol](https://modelcontextprotocol.io) server that routes AI agents to the **exact lines** of your project documentation before they touch code.

Powered by Node.js built-in **`node:sqlite`** (WAL + **FTS5/BM25** + protected exact-symbol B-tree + 1-hop link graph) with **`O(stat)` zero-staleness sync** and an optional compact LLM fallback.

- **`docs_search`** — describe a task, symptom, code symbol, or UI glyph (English, Russian, or mixed); get back ranked file paths, heading ancestry, short snippets, `whyMatched` reasons, and code-computed inclusive `startLine`–`endLine` ranges. No full document bodies, no guessed line numbers.
- **`docs_reindex`** — deterministically rebuilds the SQLite v2 index and atomically updates `.semantic-index.json` (preserving LLM-written `symptoms`, marking edited cards `semanticStale`). Pass `legacyCards: true` only if you want LLM-generated passport summaries.

**Zero npm dependencies, no `npm install`, no vector database, no mandatory LLM call.**
