---
repo: "landrix/mormot2-ai"
name: "mormot2-ai"
description: "mORMot2-based AI/LLM extension for Free Pascal and Delphi: MCP server, LLM clients, embeddings, vector stores, RAG"
readmeQualityOk: true
url: "https://github.com/landrix/mormot2-ai"
language: "Pascal"
languages: ["Pascal", "Pawn"]
languagePcts: [54, 40]
topics: ["delphi", "embeddings", "freepascal", "llm", "mcp", "mormot2", "pascal", "rag"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-07-29T07:39:11Z"
lastCommitAt: "2026-12-20T14:52:59Z"
lastReleaseAt: "2026-12-06T09:40:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["landrix", "flydev-fr"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a2988d58b18629e1b2af62c69a2c7ccc0f4f9e3df1eb60e0ba42f78843baa38/landrix/mormot2-ai"
---

# mormot2-ai — the `mormot.ai.*` extension for mORMot2 (FPC · Delphi 7 … 13)

A **mORMot-native** AI extension for **Free Pascal** and **Delphi 7 to 13** — the same
compiler range as mORMot2. It covers the Model Context Protocol, LLM clients, embeddings,
vector search and RAG, and it brings **its own inference engine in plain Object Pascal**:
no Python, no llama.cpp, no foreign `.so`/`.dll` to ship (the GPU backends load only the
system's Vulkan loader or NVIDIA driver). mORMot2's HTTP stack, JSON,
RTTI, SQLite and crypto are the foundation, not a dependency we tolerate.
