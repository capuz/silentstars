---
repo: "atliliw/langchainrust"
name: "langchainrust"
description: "A LangChain-inspired Rust framework for building LLM applications: 8+ LLM providers, agents, RAG, BM25 & hybrid search, LangGraph workflows, MCP tools, A2A protocols — all in pure Rust."
readmeQualityOk: true
url: "https://github.com/atliliw/langchainrust"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agent-framework", "ai", "ai-agents", "langchain", "langgraph", "llm", "mcp", "multi-agent", "rag", "rust"]
stars: 25
forks: 8
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2025-12-30T02:30:45Z"
lastCommitAt: "2026-12-10T15:51:44Z"
lastReleaseAt: "2026-09-14T16:39:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 57
maintainers: ["yoki123", "Mattbusel"]
openGraphImageUrl: "https://opengraph.githubassets.com/a033df22a620d0dc4f8db23a992fe3a3b89309727f8496cea589b716ac552a9c/atliliw/langchainrust"
discussionCount: 1
---

# langchainrust

**Production-grade Rust agents with crash-safe tool execution.**

A 25-crate pure-Rust workspace with one public facade: agents, tools, RAG / BM25 / hybrid
retrieval, LangGraph, MCP, A2A, guardrails, and evaluation. The mental model is
familiar if you have used LangChain; the difference is what happens when a tool
call is interrupted.

[Quick start](#quick-start) · [Crash safety](#crash-safe-tool-execution) · [Docs](https://atliliw.github.io/langchainrust/) · [Examples](https://atliliw.github.io/langchainrust/examples.html) · [中文使用指南](https://github.com/atliliw/langchainrust/blob/HEAD/docs/USAGE.md)

---

## Quick start

```toml
# Cargo.toml
[dependencies]
langchainrust = "0.34"
tokio = { version = "1", features = ["full"] }
```
