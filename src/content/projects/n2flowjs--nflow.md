---
repo: "N2FlowJS/nflow"
name: "nflow"
description: "NFlow is an intelligent document processing and knowledge management system that leverages vector embeddings and natural language processing to extract, organize, and query information from various document formats."
readmeQualityOk: true
url: "https://github.com/N2FlowJS/nflow"
homepage: "https://n2flowjs.github.io/nflow/"
language: "C"
languages: ["C", "C++"]
languagePcts: [53, 25]
topics: ["rag", "openai", "agentic-ai", "knowledge", "nodejs"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2025-03-28T09:16:17Z"
lastCommitAt: "2026-12-28T14:28:08Z"
lastReleaseAt: "2026-12-26T02:45:51Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 85
maintainers: ["n2flowjs-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ad921dc9c1541f57ad07c8d426959e4b38d3beeaee33c4d3a8730ea3f1ffb89/N2FlowJS/nflow"
---

# nflow v2.0

**Pure C11 AI Gateway, Semantic Cache & Eval Control Plane** — zero runtime dependencies, single binary, built to pair natively with [`nbase`](https://github.com/N2FlowJS/nbase).

## Features

- **OpenAI-compatible AI Gateway**: `/v1/chat/completions`, `/v1/embeddings` proxy with model-prefix routing (Ollama, Gemini, OpenAI, vLLM, or any OpenAI-compatible server).
- **2-Tier Cache**:
  - **Exact Cache** in memory (FNV-1a hash + TTL + eviction).
  - **Semantic Cache** powered by **`nbase`** (`--nbase-url http://127.0.0.1:1307`).
  - Returns `X-NFlow-Cache: HIT-EXACT | HIT-SEMANTIC | MISS | BYPASS`.
- **Observability & Metrics**: rolling ring-buffer traces (`GET /api/traces`), latency avg/p95 & cost stats (`GET /api/stats`), Prometheus export (`GET /metrics`), and optional JSONL trace log (`--trace-log`).
- **Prompt Versioning & Eval Control Plane**: versioned prompt registry (`GET/POST /api/prompts`) and automated eval runner (`POST /api/evals/run`) with `contains`, `not_contains`, `exact`, and `max_latency_ms` assertions.
- **Built-in Web Dashboard**: lightweight zero-dependency control plane served directly from `nflowd` at `http://127.0.0.1:8787/`.
