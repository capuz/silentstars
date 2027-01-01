---
repo: "bengtfrost/rag-server"
name: "rag-server"
description: "Local RAG MCP server in Rust for edge AI. SQLite + sqlite-vec + FTS5 BM25. Hybrid search, opt-in int8 rescore, cross-encoder rerank, versioned generations with rollback, LRU cache. 100% local, zero-leakage. For Goose, Aider, any agent."
readmeQualityOk: true
url: "https://github.com/bengtfrost/rag-server"
homepage: "https://github.com/bengtfrost/rag-server/releases"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["bm25", "mcp", "rag", "rust", "sqlite-vec", "vector-search", "embeddings", "hybrid-search", "local-ai", "model-context-protocol"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-06-27T08:14:18Z"
lastCommitAt: "2027-01-01T11:42:47Z"
lastReleaseAt: "2027-01-01T11:16:30Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 57
maintainers: ["bengtfrost"]
openGraphImageUrl: "https://opengraph.githubassets.com/fddc75e0a09413f3f05fd99f76b0c0722430fa1cf102e1c79226c08093cfc849/bengtfrost/rag-server"
---

# 🚀 Sovereign RAG MCP Server (Rust) — v3.2.1

> **High-Performance Legal & Code Intelligence for the Terminal.**

A "Native & Lean" implementation of a Retrieval-Augmented Generation (RAG) server written in **Rust**. Exposes high-precision search logic via the **Model Context Protocol (MCP)**, optimized for **Void GNU/Linux** and **Intel iGPU (Vulkan)** hardware.

By bypassing the "PCIe dinosaur" and utilizing **Unified Memory Architecture (UMA)**, this server provides the lightning-fast "memory" required for autonomous agents like **Goose** and **Aider**.

> **Binary name.** The Cargo package and binary are `rag-server-mcp` (see `Cargo.toml`). If your Goose config or shell aliases still point at `rag-server`, either update them or add a symlink:
>
> ```bash
> ln -s ~/.config/rag-server/target/release/rag-server-mcp \
>       ~/.config/rag-server/target/release/rag-server
> ```

---

## 📡 Communication Model

The Rust RAG server is **not an HTTP server**. It has three distinct communication paths, and only one of them speaks MCP:
