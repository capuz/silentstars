---
repo: "warifmust/maktabah-knowledge-base"
name: "maktabah-knowledge-base"
description: "Open-source, plug-and-play Islamic RAG knowledge bases (Hadith, Dua, Fiqh, Tafsir) with pre-computed vector embeddings for pgvector, Qdrant, and Agenta."
readmeQualityOk: true
url: "https://github.com/warifmust/maktabah-knowledge-base"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["chromadb", "dua", "hadith", "islamic", "knowledge-base", "open-data", "pgvector", "qdrant", "rag", "vector-database"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T16:22:19Z"
lastCommitAt: "2026-12-06T12:28:25Z"
lastReleaseAt: "2026-11-30T11:33:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 30
maintainers: ["warifmust"]
openGraphImageUrl: "https://opengraph.githubassets.com/55d64f3182571d5776c7d269edb41099b51014e4984c530c1d87ef0f37ffd7a8/warifmust/maktabah-knowledge-base"
---

# Maktabah Knowledge Base

Open-source, plug-and-play Islamic RAG knowledge bases (**Hadith, Dua, Fiqh, Tafsir**) with pre-computed vector embeddings ready to import into **Qdrant**, **Postgres (`pgvector`)**, **ChromaDB**, **`sqlite-vec`**, **Agenta**, or any vector database, with **zero re-embedding**.

## Available Knowledge Bases

All KBs use `openai/text-embedding-3-large` (`1024`-dim Cosine) with Arabic + English text unless noted otherwise.

### Standalone Books

| ID | Title | Category | Chunks | Release |
| :--- | :--- | :--- | ---: | :--- |
| `hisnul-muslim` | [Hisnul Muslim (Fortress of the Muslim)](https://github.com/warifmust/maktabah-knowledge-base/blob/HEAD/kbs/dua/hisnul-muslim/README.md) | Dua | 223 | [`hisnul-muslim-v1.0.0`](https://github.com/warifmust/maktabah-knowledge-base/releases/tag/hisnul-muslim-v1.0.0) |
| `nawawi-40` | [An-Nawawi's 40 Hadith (with Commentary)](https://github.com/warifmust/maktabah-knowledge-base/blob/HEAD/kbs/hadith/nawawi-40/README.md) | Hadith | 182 | [`nawawi-40-v1.0.0`](https://github.com/warifmust/maktabah-knowledge-base/releases/tag/nawawi-40-v1.0.0) |
