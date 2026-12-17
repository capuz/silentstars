---
repo: "markhuangai/dense-mem"
name: "dense-mem"
description: "Self-hosted AI agent memory server with MCP, evidence provenance, typed claims, conflict detection, embeddings, recall, PostgreSQL, and pgvector"
readmeQualityOk: true
url: "https://github.com/markhuangai/dense-mem"
homepage: "https://markhuang.ai/blog/ai-memory-beyond-rag"
language: "Go"
languages: ["Go"]
languagePcts: [71]
topics: ["agent-memory", "ai-memory", "conflict-detection", "docker", "embeddings", "golang", "knowledge-graph", "llm-memory", "mcp", "mcp-server"]
stars: 42
forks: 6
openIssues: 20
closedIssues: 450
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-04-13T21:31:57Z"
lastCommitAt: "2026-12-17T22:56:05Z"
lastReleaseAt: "2026-05-30T19:07:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["Z-M-Huang"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae2d78b6d6376ea1e63af3e20eef9a280ffe4696407f1c5b8e23f81f526ab03b/markhuangai/dense-mem"
discussionCount: 2
---

Dense-Mem is a standalone HTTP MCP memory server using Streamable HTTP. AI
clients choose what to remember; Dense-Mem stores exact Evidence, preserves its
sources and lifecycle, and retrieves authorized memory across conversations.

PostgreSQL with pgvector is the durable authority. Redis is coordination only:
a single-node deployment can use process memory; a multi-instance deployment
requires Redis or equivalent distributed coordination.

## Try the demo

[Open the hosted demo](https://demo-dense-mem.markhuang.ai) to create a temporary,
isolated team and try disposable memory before self-hosting.

    Watch the walkthrough on YouTube (1:01)
