---
repo: "gollem-dev/gollem"
name: "gollem"
description: "Go framework for agentic AI app with MCP and built-in tools"
readmeQualityOk: true
url: "https://github.com/gollem-dev/gollem"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ai-agents", "go", "llm"]
stars: 201
forks: 14
openIssues: 3
closedIssues: 15
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2025-04-19T03:36:30Z"
lastCommitAt: "2026-12-05T12:26:16Z"
lastReleaseAt: "2025-06-10T00:24:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 31
maintainers: ["m-mizutani", "Osamaali313"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/968946165/200665c5-f8d7-43a5-a125-08e0c1e78c33"
---

# 🤖 gollem [](https://pkg.go.dev/github.com/gollem-dev/gollem) [](https://github.com/gollem-dev/gollem/actions/workflows/test.yml) [](https://github.com/gollem-dev/gollem/actions/workflows/lint.yml) [](https://github.com/gollem-dev/gollem/actions/workflows/gosec.yml) [](https://github.com/gollem-dev/gollem/actions/workflows/trivy.yml)

GO for Large LanguagE Model (GOLLEM)

`gollem` provides:
- **Common interface** to query prompt to Large Language Model (LLM) services
  - Generate / Stream: Generate text content from prompt (with per-call option overrides)
  - GenerateEmbedding: Generate embedding vector from text (OpenAI, Gemini and Ollama)
- **Framework for building agentic applications** of LLMs with
  - Tools by MCP (Model Context Protocol) server and your built-in tools
  - Automatic session management for continuous conversations
  - Portable conversational memory with history for stateless/distributed applications
  - Intelligent memory management with automatic history compaction
  - Middleware system for monitoring, logging, and controlling agent behavior
