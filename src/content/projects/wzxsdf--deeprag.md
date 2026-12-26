---
repo: "wzxsdf/DeepRAG"
name: "DeepRAG"
description: "Agentic RAG Q&A system built on LangGraph: Corrective RAG (CRAG) self-correcting retrieval loop · BGE-M3/BM25 hybrid recall · Cross-Encoder reranking · resumable ablation evaluation | Corrective RAG (CRAG) reference implementation on LangGraph: hybrid retrieval, rerank & eval harness"
originalDescription: "基于 LangGraph 的 Agentic RAG 问答系统: Corrective RAG (CRAG) 纠正式检索自纠闭环 · BGE-M3/BM25 混合召回 · Cross-Encoder 重排 · 断点续跑消融评测 | Corrective RAG (CRAG) reference implementation on LangGraph: hybrid retrieval, rerank & eval harness"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wzxsdf/DeepRAG"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["agentic-rag", "bge-m3", "chinese-nlp", "corrective-rag", "crag", "fastapi", "hybrid-search", "knowledge-base", "langgraph", "llm"]
stars: 116
forks: 5
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 7
createdAt: "2026-08-02T16:07:24Z"
lastCommitAt: "2026-12-26T20:39:50Z"
lastReleaseAt: "2026-12-24T12:30:29Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 94
undervaluedScore: 34
maintainers: ["wzxsdf", "zarelloshake", "TheCaptainUniverse"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1320356037/cacbc315-af53-4314-a6dd-51a878c29710"
discussionCount: 0
---

# DeepRAG

**A self-hostable Agentic RAG: answers from your knowledge base come with citations, and every improvement can be verified with data.**

A Corrective RAG implementation based on LangGraph 1.x: hybrid retrieval, Cross-Encoder reranking, evidence-driven query rewriting and regeneration, and a reproducible evaluation system.

[快速开始](#快速开始) · [核心能力](#核心能力) · [系统架构](#系统架构) · [评测](#评测) · [部署与上线边界](#部署与上线边界) · [English](https://github.com/wzxsdf/DeepRAG/blob/HEAD/README_EN.md)

## Project Overview

DeepRAG is a self-hostable RAG Q&A system. It implements the Q&A process as a **CRAG (Corrective RAG, Corrective Retrieval-Augmented Generation)** state machine: retrieve → evaluate evidence → generate → verify. When evidence is insufficient, it rewrites the query and retrieves again. When the answer has defects, it regenerates using the verification feedback. When the retry limit is reached and the answer still cannot be adequately substantiated, it explicitly degrades and does not present low-scoring evidence as a reliable answer.
