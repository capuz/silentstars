---
repo: "bug-ops/zeph"
name: "zeph"
description: "A memory-first AI agent that remembers why decisions were made — not just the last message. Runs local (Ollama), cloud (Claude · OpenAI · Gemini), or decentralized TEE. Graph memory, self-learning skills, multi-model routing, sandboxed tools. MCP · ACP · A2A. One Rust binary."
readmeQualityOk: true
url: "https://github.com/bug-ops/zeph"
homepage: "https://bug-ops.github.io/zeph/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ai-agent", "claude", "cli", "llm", "ollama", "rust", "telegram-bot", "mcp", "multi-model", "openai"]
stars: 75
forks: 10
openIssues: 200
closedIssues: 4674
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2026-02-05T20:35:40Z"
lastCommitAt: "2026-12-28T14:30:54Z"
lastReleaseAt: "2026-02-08T19:50:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 47
maintainers: ["bug-ops"]
openGraphImageUrl: "https://opengraph.githubassets.com/20668ae2b7793f3476a60f33ae30dc0dca5cfac6c312ae0db5794c938fe30ae7/bug-ops/zeph"
discussionCount: 1
---

# Zeph

  **A memory-first AI agent for long-running work — local, cloud, or decentralized.**

Most AI assistants forget everything the moment you close the window. Zeph is built the other way around: it **remembers**.

Point it at your code, your documents, or your team chat, and it keeps working across days and sessions — recalling not just *what* was said, but *why* a decision was made. It runs on your laptop with free local models, reaches for the cloud (or a decentralized network) only when a task is genuinely hard, and keeps your API keys encrypted and your tools sandboxed the entire time.

It's a single ~12 MB Rust binary. No Python, no Node, no database server to babysit.

---

## Try it in 60 seconds

```bash
curl -fsSL https://github.com/bug-ops/zeph/releases/latest/download/install.sh | sh
zeph init      # interactive wizard sets up your provider and keys
zeph           # start talking
```

Prefer to stay fully offline? Run [Ollama](https://ollama.ai), pull two small models, and nothing ever leaves your machine:

```bash
ollama pull qwen3:8b
ollama pull qwen3-embedding
zeph init && zeph
```
