---
repo: "Surendra-4/vectorflow-rag"
name: "vectorflow-rag"
description: "I am developing an end-to-end, production-grade semantic retrieval and RAG system named VectorFlow-RAG, designed to demonstrate strong machine learning engineering, system design, and experimental research skills for industry-grade ML roles."
readmeQualityOk: true
url: "https://github.com/Surendra-4/vectorflow-rag"
homepage: "https://vectorflow-rag.vercel.app"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [73, 26]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-10-26T20:38:28Z"
lastCommitAt: "2026-12-22T12:46:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["Surendra-4"]
openGraphImageUrl: "https://opengraph.githubassets.com/6247df2949a48021713b142915482fab1bc8266940e86c9cf7fa26947e1729e4/Surendra-4/vectorflow-rag"
---

# VectorFlow-RAG

A local-first retrieval-augmented generation platform. Ingest your documents, search them with hybrid BM25 + vector retrieval, and get answers with citations from a local or hosted LLM.

FastAPI backend, Next.js frontend. Runs entirely on your own machine, or online for free on Vercel.

## Features

- **Hybrid retrieval.** BM25 and dense vectors, fused with Reciprocal Rank Fusion. Optional cross-encoder reranking and LLM query expansion (multi-query, HyDE).
- **Citations.** An answer cites the passages it used by number, and every passage carries its document, page, chunk and per-retriever rank.
- **Follow-up questions.** A follow-up is read in the light of the conversation so far and restated on its own before it is searched for. Conversations are kept in your own browser, so a reload does not lose them and an earlier one can be reopened.
- **Private files.** What someone adds is theirs alone to search and delete. The admin can share a file with everyone, and cannot read anyone else's files or questions in the app.
- **Large files.** The web form sends a big file in parts, so the 4.5 MB request limit of a serverless host is not the limit on a file.
