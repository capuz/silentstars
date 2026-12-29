---
repo: "bnomei/frigg"
name: "frigg"
description: "Fast local code intelligence for AI agents powered by AST Treesitter, SCIP, semantic search and a reranker"
readmeQualityOk: true
url: "https://github.com/bnomei/frigg"
homepage: "https://frigg.bnomei.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["ai-agents", "ast", "code-intelligence", "code-navigation", "cross-repository", "kotlin", "local-first", "mcp", "mcp-server", "php"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-04T12:37:32Z"
lastCommitAt: "2026-12-29T09:53:17Z"
lastReleaseAt: "2026-05-27T19:56:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 77
maintainers: ["ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/d250ddcb97815fd18e34a3c12e3543279dcbc20c0919356ba2d7557f8b742c2e/bnomei/frigg"
fundingLinks: ["GITHUB:https://github.com/bnomei", "BUY_ME_A_COFFEE:https://buymeacoffee.com/bnomei"]
---

# frigg

Frigg gives AI agents local, source-backed code search and navigation without sending whole repositories through every prompt.

It turns each repository into searchable, navigable context for Codex, Claude, Cursor, and other MCP clients: lexical and hybrid search, symbols, structural queries, definitions, references, bounded reads, and runtime health through one local MCP service.

Frigg is local-first OSS. It builds a repository model under `.frigg/`, serves it over MCP, and keeps the useful parts plain: a CLI, a local SQLite store, explicit client adoption, cacheable runtime state, and source-backed answers.
