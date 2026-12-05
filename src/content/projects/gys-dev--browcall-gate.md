---
repo: "gys-dev/browcall-gate"
name: "browcall-gate"
description: "GPT Inner Call is a monorepo project designed to bridge the gap between AI chat interfaces (like ChatGPT and Claude) and automated workflows. It provides a way to \"call\" these AI models internally by automating their web interfaces through a dedicated browser extension. https://browgate-docs.vercel.app/#/"
readmeQualityOk: true
url: "https://github.com/gys-dev/browcall-gate"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-21T13:40:12Z"
lastCommitAt: "2026-12-05T12:26:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 31
maintainers: ["gys-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/9149d256be7447266f2e3cb8638e7939aa8aa1c760f7807c03b6e45b24cb2f23/gys-dev/browcall-gate"
---

# GPT Inner Call (Browcall)

GPT Inner Call is a monorepo project designed to bridge AI chat interfaces (ChatGPT, Claude, Gemini, and Perplexity), automated workflows, and local Model Context Protocol (MCP) servers.

---

## 🚀 Key Components

The project is organized as a monorepo using [Nx](https://nx.dev/):

### 🧩 Apps
- **[Browcall Extension](https://github.com/gys-dev/browcall-gate/blob/HEAD/apps/extension)**: Chrome Manifest V3 extension that automates live AI chat tabs (`chatgpt.com`, `claude.ai`, `gemini.google.com`, `perplexity.ai`) with a React popup UI, MV3 session persistence, and an in-page HUD.
- **[GPT Auto API](https://github.com/gys-dev/browcall-gate/blob/HEAD/apps/gpt-auto-api)**: Express + WebSocket server exposing OpenAI (`/v1/chat/completions`), Anthropic (`/v1/messages`), and live SSE (`/sse`, `/v1/sse`, `/v1/chat/sse`) endpoints backed by pinned browser tabs.
- **[MCP Gateway](https://github.com/gys-dev/browcall-gate/blob/HEAD/apps/mcp-gateway)**: Remote MCP proxy and workspace-aware router exposing Streamable HTTP (`/mcp`) and SSE (`/sse`, `/messages`) endpoints for AI clients over WebSocket connections from Local MCP Bridges.
