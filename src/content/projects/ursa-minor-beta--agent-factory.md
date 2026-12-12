---
repo: "Ursa-Minor-Beta/agent-factory"
name: "agent-factory"
description: "Backend API for building and executing AI agent workflows. Create, run, and manage AI agents using a node-graph workflow system via REST API."
readmeQualityOk: true
url: "https://github.com/Ursa-Minor-Beta/agent-factory"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 7
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-08T10:22:47Z"
lastCommitAt: "2026-12-12T18:44:03Z"
lastReleaseAt: "2026-11-24T16:25:29Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 52
maintainers: ["dima-drui", "Cre-eD"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b4f373fd8ca995e868415ea7474935127ea161f981fc43f404eeaa0a6d15b4a/Ursa-Minor-Beta/agent-factory"
---

# Agent Factory

Backend API for building and executing AI agent workflows using a node-graph system.

> **💻 UI:** A web-based UI client is available at [agent-factory-ui](https://github.com/Ursa-Minor-Beta/agent-factory-ui).

> **🐳 One shot Docker Deployment:** For a complete deployment with both API and UI, see [agent-factory-docker-api-ui](https://github.com/Ursa-Minor-Beta/agent-factory-docker-api-ui).

## Features

- **Node Graph Workflows** - Define agents as connected nodes
- **Composable Agents** - Agents can call other agents as sub-workflows or llm-tools
- **Multi-Provider LLM** - Anthropic, OpenAI (Responses API), Ollama, DeepSeek, Groq, Mistral, OpenRouter, Together AI, xAI, plus any OpenAI-compatible endpoint (vLLM, LM Studio, LiteLLM, ...) via custom `baseUrl` (Chat Completions)
- **Remote MCP Servers** - LLM nodes on Anthropic and OpenAI can use tools from remote MCP servers (`mcpServers`), called natively by the provider; auth via `{{secret:KEY}}`
- **Memory System** - Persistent storage with collections, schemas, and CRUD operations
- **Builtin Tools** - LLM function calling for agents, memory, collections, and session notes
  - Agent tools: `create_agent`,…
