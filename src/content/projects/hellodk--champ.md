---
repo: "hellodk/champ"
name: "champ"
description: "Open-source VS Code extension — AI coding agent with local LLM support, multi-provider auto-discovery, and autonomous workflows"
readmeQualityOk: true
url: "https://github.com/hellodk/champ"
homepage: "https://marketplace.visualstudio.com/items?itemName=champ-oss.champ"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [68, 30]
topics: ["ai", "coding-agent", "llama-cpp", "llm", "local-llm", "multi-agent", "ollama", "open-source", "typescript", "vscode-extension"]
stars: 5
forks: 1
openIssues: 22
closedIssues: 261
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-12T09:28:49Z"
lastCommitAt: "2026-12-25T03:52:23Z"
lastReleaseAt: "2026-05-13T00:23:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 71
maintainers: ["hellodk", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/30b5a0d8761b33d8f2085a4e3861a9ed576fe595951232c3f4e37f8aae834a2b/hellodk/champ"
---

# Champ

**Local-first, security-visible coding agent** for the **terminal** and **VS Code** — a self-hosted stack with explicit approvals and audit, not a drop-in replacement for another vendor’s agent. Single native Rust `champ` binary (no Node.js required at runtime), Ollama / OpenAI-compatible defaults, task-aware routing, hybrid RAG index, headless LSP, MCP, policy-gated tools, and hash-chained audit.

```
You ──▶ champ (Rust) / VS Code ──▶ Agent ─┬─▶ SmartRouter (coding · chat · embedding)
                                         ├─▶ Policy · approvals · Bubblewrap · audit trail
                                         ├─▶ RAG index (vector + lexical) & headless LSP
                                         └─▶ Teams (--worktree) · MCP · Plugins · Skills
```

This `README.md` is the **single comprehensive User Guide & Reference** for Champ. Detailed reference archives and design specs live under [docs/](https://github.com/hellodk/champ/blob/HEAD/docs/README.md).

---
