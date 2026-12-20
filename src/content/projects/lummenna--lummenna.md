---
repo: "Lummenna/Lummenna"
name: "Lummenna"
description: "Lummenna Community Edition (AGPL-3.0-or-later)"
readmeQualityOk: true
url: "https://github.com/Lummenna/Lummenna"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 8
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-19T11:38:48Z"
lastCommitAt: "2026-12-20T09:39:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 68
undervaluedScore: 26
maintainers: ["Lummenna"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5c8544e3e6b27728254b5528dd3116ae9a78e0ceb0b2340b5f524ba36168658/Lummenna/Lummenna"
---

┌───┐
     ┌──┤   ├──┐
     │  │ ✦ │  │
     └──┤   ├──┘
        └───┘

---

## What is Lummenna?

Lummenna is a **local-first memory store for LLM agents** — it organizes agent memories in a structured memory palace (rooms, loci, chunks) with hybrid retrieval, managed decay, and native integrations. It runs entirely on your hardware with no cloud dependencies.

- **No cloud.** Embeddings run locally via ONNX Runtime. Storage is single-file SQLite.
- **Optional daemon.** Background scheduler auto-starts with `lummenna serve`; can also run standalone with `lummenna daemon start`.
- **Hybrid retrieval.** BM25 (SQLite FTS5), cosine-similarity vector search, and optional graph traversal with reciprocal rank fusion.
- **Managed memory lifecycle.** Three-layer forgetting: time-based decay, similarity interference, and budget eviction.
- **Resumable agent sessions.** Agents keep durable working context — identity, transcript window, checkpointed state and equilibrium — so a restarted agent continues instead of starting cold.
- **Integrations.** LangGraph checkpoint saver, LangChain memory adapter, MCP server, FastAPI REST API.

---
