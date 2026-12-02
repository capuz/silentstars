---
repo: "crajah/post-graph-rag"
name: "post-graph-rag"
description: "High-Precision GraphRAG. Native to PostgreSQL."
readmeQualityOk: true
url: "https://github.com/crajah/post-graph-rag"
homepage: "https://crajah.github.io/post-graph-rag/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "embeddings", "graphrag", "knowledge-graph", "llm", "pgvector", "postgresql", "python", "rag", "retrieval-augmented-generation"]
stars: 13
forks: 3
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-25T10:09:49Z"
lastCommitAt: "2026-12-01T23:59:28Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 51
maintainers: ["crajah", "Sahvendra7", "slsgzs-cloud"]
openGraphImageUrl: "https://opengraph.githubassets.com/538fe336f02b407e53a72106f0adbf20893a1155a2c5c7a3d7c135476f958d45/crajah/post-graph-rag"
fundingLinks: ["GITHUB:https://github.com/crajah"]
---

# post-graph-rag

**Graph RAG with a memory of time — on the PostgreSQL you already run.**

`post-graph-rag` extracts entities and relations with an LLM, stores them as a property graph beside `pgvector` embeddings, and answers questions by fusing vector similarity, graph traversal and full-text search. What makes it different: **a later document can close an earlier fact**, so your model stops reporting that someone is both an ally and a rival.

No separate vector store. No graph engine to operate. One database, one consistency model, one backup — and transactions that span your graph *and* your application tables.

The graph layer underneath is [post-graph](https://github.com/crajah/post-graph), also usable on its own — [more below](#post-graph).

## 📈 Benchmarks

Paper: [arXiv:2608.24921](https://arxiv.org/abs/2608.24921).

### LongMemEval: long-horizon chat memory

On the full 500-question [LongMemEval](https://arxiv.org/abs/2410.10813) set — all six question types, nothing sampled — against the numbers Zep publish for Graphiti ([arXiv:2501.13956](https://arxiv.org/abs/2501.13956)):
