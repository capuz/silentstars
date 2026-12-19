---
repo: "rizukirr/Freyja"
name: "Freyja"
description: "Freyja is an open-source Rust library for LLM calls and AI agents"
readmeQualityOk: true
url: "https://github.com/rizukirr/Freyja"
homepage: "https://rizukirr.github.io/freyja-web/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ai-agent", "ai-agent-framework", "ai-agent-tools", "ai-agents", "ai-agents-framework", "ai-orchestrated", "ai-orchestration", "ai-orchestration-engine", "ai-orchestrator", "llm"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-08-01T16:50:17Z"
lastCommitAt: "2026-12-19T16:45:12Z"
lastReleaseAt: "2026-11-29T11:34:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 68
maintainers: ["rizukirr"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1319462525/7efbf316-5a7f-4fb8-a5dc-ac221d52f29a"
fundingLinks: ["GITHUB:https://github.com/rizukirr", "KO_FI:https://ko-fi.com/rizukirr"]
discussionCount: 0
---

# Freyja

Build AI agents in Rust, on any model provider.

You write one agent. Freyja speaks OpenAI, Anthropic, Gemini and any OpenAI-compatible endpoint, such as DeepSeek, Groq, OpenRouter or Ollama, so changing vendor is changing one line.

New here? [Build a customer support agent](https://rizukirr.github.io/freyja-web/docs/recipes/support-agent/) walks through a whole agent in about 120 lines: answers from help articles, order lookups, refunds a person approves, and a test that scores it.

## Quick start

```bash
cargo add freyja
cargo add tokio --features macros,rt-multi-thread
```
