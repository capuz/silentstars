---
repo: "saqrianoo/Pagelore"
name: "Pagelore"
description: "Open-source retrieval layer for any AI app. Turn files, web pages, S3 and text into cited passages. Hybrid search, reranking, graph RAG, query rewriting, contextual chunks, per-document permissions and built-in evaluation. 9 vector DBs, 18 embedding providers. FastAPI + Postgres."
readmeQualityOk: true
url: "https://github.com/saqrianoo/Pagelore"
homepage: "https://saqrianoo.github.io/Pagelore/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai", "docling", "embeddings", "fastapi", "hybrid-search", "llm", "pgvector", "postgresql", "python", "qdrant"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-15T20:33:44Z"
lastCommitAt: "2026-12-12T21:23:24Z"
lastReleaseAt: "2026-12-05T14:21:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 45
maintainers: ["saqrianoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/75bc188c6b9b9e1c94153261e0f432261a9fe7ac5b55b603b54ac04cf7007f11/saqrianoo/Pagelore"
---

### The open-source retrieval layer for any AI app

Turn files, web pages, S3 buckets and raw text into searchable,
citation-ready knowledge, using the vector database and embedding model
you choose.

---

Pagelore is a RAG backend built on FastAPI. Give it documents of almost any
kind and it extracts the text, chunks it the way you choose, embeds the
chunks and indexes them in your vector database. Your app sends a question
and gets back the most relevant passages, each with a ready-made citation
such as `report.pdf, pages 3-4, Refunds > Terms`.

Pagelore is **the semantic layer only: it never uses an LLM to answer
questions** (an optional LLM only helps with internal work). Any chatbot,
agent or AI app can use it for retrieval, with any model, and the embedding
model, vector database and reranker can each be swapped through
configuration.
