---
repo: "hellodk/champ"
name: "champ"
description: "Open-source VS Code extension — AI coding agent with local LLM support, multi-provider auto-discovery, and autonomous workflows"
readmeQualityOk: true
url: "https://github.com/hellodk/champ"
homepage: "https://marketplace.visualstudio.com/items?itemName=champ-oss.champ"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["ai", "coding-agent", "llama-cpp", "llm", "local-llm", "multi-agent", "ollama", "open-source", "typescript", "vscode-extension"]
stars: 5
forks: 0
openIssues: 8
closedIssues: 174
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-12T09:28:49Z"
lastCommitAt: "2026-12-13T19:10:49Z"
lastReleaseAt: "2026-05-13T00:23:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 66
maintainers: ["hellodk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b735b53b12ded0440e78d35838de4f733b6d1a9f1f80c9dbcb29a8440111e14c/hellodk/champ"
---

# Champ — AI Coding Agent for VS Code & Terminal

Open-source coding agent for **VS Code** and the **terminal (`champ` CLI)** with local-first LLM support, multi-agent orchestration, a watcher-fresh RAG codebase index, skills, project rules, and defense-in-depth safety. Built in TypeScript with TDD (400+ test files across unit, integration, and E2E suites).

```
User ─▶ VS Code / CLI ─▶ AgentController ─┬─▶ EndpointRegistry (7 providers)
      (@Files @Codebase @Git / Skills)    ├─▶ ToolRegistry (approval-gated)
                                          ├─▶ RAG Index (watcher-fresh, persisted)
                                          └─▶ Multi-Agent Teams / Workflows / MCP
```

---
