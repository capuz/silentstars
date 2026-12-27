---
repo: "romiluz13/Hybrid-Search-RAG"
name: "Hybrid-Search-RAG"
description: "Hybrid search, knowledge bases and agent memory on MongoDB, in one small Python package"
readmeQualityOk: true
url: "https://github.com/romiluz13/Hybrid-Search-RAG"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["agent-memory", "hybrid-search", "knowledge-base", "mcp", "mongodb", "python", "rag", "vector-search", "voyage-ai"]
stars: 68
forks: 21
openIssues: 3
closedIssues: 38
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2025-12-15T13:24:16Z"
lastCommitAt: "2026-12-27T12:46:31Z"
lastReleaseAt: "2026-12-27T09:23:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 43
maintainers: ["romiluz13"]
openGraphImageUrl: "https://opengraph.githubassets.com/83da2b22a44ea82d4dda336b8981cb594e5f42fcad6cab1115dd27fcd1ae6e98/romiluz13/Hybrid-Search-RAG"
---

# HybridRAG

**Hybrid search, knowledge bases and agent memory on MongoDB, in one small Python package.**

Your text, vectors, graph, conversations and memories live in one database. MongoDB creates the embeddings, merges the searches and walks the graph. Your code never copies data between stores.

## Quick start

You need Python 3.12 or later, Docker, and a Voyage AI key from Atlas or [voyageai.com](https://www.voyageai.com).

```bash
pip install mongodb-hybridrag
export VOYAGE_API_KEY=...

mkdir docs && printf '# VPN errors\n\n## KX-4480\n\nThe account is locked after five failed sign-ins. Wait 30 minutes.\n' > docs/vpn-errors.md

hybridrag up               # MongoDB 9 with Search, and the indexes
hybridrag ingest docs/     # Markdown, text, HTML, PDF
hybridrag search "KX-4480"
```

```text
1. vpn-errors.md (VPN errors > KX-4480)  text #1, vector #1
   VPN errors > KX-4480 The account is locked after five failed sign-ins. Wait 30 minutes.
```
