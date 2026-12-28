---
repo: "CyberAli-eng/enterprise-rag-engine"
name: "enterprise-rag-engine"
description: "Secure multi-tenant RAG service: per-tenant data isolation, pluggable vector stores and LLM providers. FastAPI + LangChain."
readmeQualityOk: true
url: "https://github.com/CyberAli-eng/enterprise-rag-engine"
homepage: "https://cyberali-eng.github.io/enterprise-rag-engine/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["chromadb", "fastapi", "langchain", "llm", "multi-tenant", "rag", "retrieval-augmented-generation", "vector-database"]
stars: 5
forks: 0
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-07-13T02:01:45Z"
lastCommitAt: "2026-12-28T14:41:11Z"
lastReleaseAt: "2026-12-28T14:41:16Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 55
undervaluedScore: 15
maintainers: ["CyberAli-eng"]
openGraphImageUrl: "https://opengraph.githubassets.com/016a86a6445bc133fc0a6b2a4dc5c1594ce7afc6ab7a2edc36c7d59aedb5f687/CyberAli-eng/enterprise-rag-engine"
---

# Enterprise RAG Engine

Secure Retrieval-Augmented Generation service that connects unstructured corporate documents to LLMs — with per-tenant data isolation, pluggable vector stores and model providers, and no secrets ever committed to source control.

▶ **[Watch the 2-minute demo with voice-over](https://cyberali-eng.github.io/enterprise-rag-engine/#demo)** · [Project page & API docs](https://cyberali-eng.github.io/enterprise-rag-engine/) · [Write-up on DEV](https://dev.to/cyberalieng/multi-tenant-rag-stop-one-customers-documents-leaking-into-anothers-answers-4i3h)

## Why this exists

Most RAG tutorials wire an LLM straight to a vector store with no auth, no tenant boundaries, and API keys hardcoded in a script. This project is the opposite: a small, honest reference implementation of what "production-grade" actually requires —
