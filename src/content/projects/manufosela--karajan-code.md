---
repo: "manufosela/karajan-code"
name: "karajan-code"
description: "Your AI writes the code; Karajan governs how it happens: TDD-first method, cross-AI review on every commit and git gates that make a false green impossible. Works with Claude, Codex, Gemini, OpenCode and Aider, on the subscriptions you already pay for. MCP server included."
readmeQualityOk: true
url: "https://github.com/manufosela/karajan-code"
homepage: "https://karajancode.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
topics: ["ai-agent", "ai-orchestration", "ai-code-review", "ai-governance", "claude-code", "code-review", "developer-tools", "git-hooks", "mcp", "mcp-server"]
stars: 46
forks: 9
openIssues: 101
closedIssues: 2040
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-02-11T10:19:01Z"
lastCommitAt: "2026-12-29T04:42:55Z"
lastReleaseAt: "2026-03-29T20:11:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["manufosela"]
openGraphImageUrl: "https://opengraph.githubassets.com/0248727993e80e4c264b05bbf59c3801270c8d0e3b43b238f4a0a5a9a932f038/manufosela/karajan-code"
discussionCount: 7
---

The environment that governs AI-driven development — your agent orchestrates, Karajan governs.

---

Your AI agent (Claude Code, Codex, Copilot, Antigravity, Cursor…) writes the code. **Karajan governs how it happens**: it installs a method your agent follows on every task, and enforces it with git gates that make a false green structurally impossible.

- **RAG before assuming** — `kj rag query` answers what your codebase does; no agent guesses. The install wires it as a native MCP tool (`kj_rag_query`) so querying the index is the agent's cheapest path. Works out of the box: local Ollama, or the built-in ONNX embedder when nothing can be installed; cloud embedders require an explicit sensitivity declaration and PII-redact every chunk. A distilled engineering canon rides along: `kj rag query --library` serves pattern cards (when it applies, when it does NOT, the canonical citation) so plans name a greenfield alternative instead of following the legacy line by inertia.
