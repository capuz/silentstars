---
repo: "Filippo-Venturini/ctxvault"
name: "ctxvault"
description: "Local-first memory for AI agents: semantic, procedural and episodic vaults you compose, control and query. CLI, MCP, HTTP and Python."
readmeQualityOk: true
url: "https://github.com/Filippo-Venturini/ctxvault"
homepage: "https://filippo-venturini.github.io/ctxvault/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["ai-agents", "chromadb", "embeddings", "knowledge-base", "langchain", "llm", "local-first", "multi-agent", "python", "rag"]
stars: 73
forks: 18
openIssues: 7
closedIssues: 27
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2025-12-12T09:07:56Z"
lastCommitAt: "2026-12-29T13:52:32Z"
lastReleaseAt: "2026-04-10T12:35:30Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 51
maintainers: ["Filippo-Venturini", "github-actions[bot]", "ningyixi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1115046997/8e4ac9dd-35cb-4de2-a04c-82fa6a652a86"
---

[Live demo](https://filippo-venturini.github.io/ctxvault/demo.html) • [Docs](https://filippo-venturini.github.io/ctxvault/) • [Quick Start](#quick-start) • [Examples](#examples) • [Roadmap](#roadmap) • [Contributing](#contributing)

---

## What is CtxVault?

Most agent frameworks treat memory as an afterthought: a shared vector store where isolation depends on configuration staying correct and everything, facts and procedures alike, gets embedded into the same undifferentiated index. The agent cannot tell what it knows from how it should act.

CtxVault is built around a different primitive. Memory is organized into **vaults**: self-contained, directory-backed units with explicit types, one for each kind of memory an agent has. Isolation is structural, the topology is defined explicitly (one vault per agent, a shared knowledge base, private skills for a specific role, or any combination), with access control that determines exactly which agents can reach which vault.

The result is a memory layer that behaves like real infrastructure: typed, composable, observable, persistent and entirely local.
