---
repo: "cliver-project/CLIver"
name: "CLIver"
description: "Embeddable Python LLM agent core with tools, Agent Skills, MCP, and media generation."
readmeQualityOk: true
url: "https://github.com/cliver-project/CLIver"
homepage: "https://cliver-project.github.io/CLIver/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["ai-agents", "agent-framework", "agent-skills", "agentic-ai", "image-generation", "llm", "llm-agents", "mcp", "media-generation", "model-context-protocol"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-04-16T01:23:16Z"
lastCommitAt: "2026-12-20T14:54:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 70
maintainers: ["gaol"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb0a13fb8a390437f6bf2f073a207f5916ab245471d30fdf7d63995d0ac3d17a/cliver-project/CLIver"
discussionCount: 1
---

---

CLIver is an **embeddable agent core with a companion CLI**, built from two packages:

- **`cliver-core`** — the embeddable engine: an agent loop with tool calling, provider engines
  for the OpenAI and Anthropic protocols, per-purpose model bindings (chat, image, video, TTS,
  ASR, embed, rerank), nine built-in tools, API-backed web search, Agent Skills, MCP, and opt-in permission and
  execution-policy axes. No CLI, database, or config files — Python objects in, messages out.
- **`cliver`** — the CLI application built on `cliver-core`: config-path and skill-discovery
  conventions plus a `cliver` command that runs one task per invocation or starts a streaming
  interactive REPL, with interactive tool approval in both modes. It remains experimental and
  is published to PyPI as `cliver`.
