---
repo: "flyingrobots/graft"
name: "graft"
description: "A context governor for coding agents: serves the smallest structurally correct view of a codebase instead of raw files."
readmeQualityOk: true
url: "https://github.com/flyingrobots/graft"
homepage: "https://www.npmjs.com/package/@flyingrobots/graft"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai-agents", "code-intelligence", "coding-agents", "context-engineering", "developer-tools", "llm", "mcp", "model-context-protocol", "tree-sitter", "typescript"]
stars: 25
forks: 2
openIssues: 165
closedIssues: 140
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-02T04:05:05Z"
lastCommitAt: "2026-12-24T12:33:12Z"
lastReleaseAt: "2026-04-05T13:16:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 88
undervaluedScore: 47
maintainers: ["flyingrobots"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1199115508/134936d0-cbcb-4b35-8534-ef818e8ce031"
---

# Graft

**A context governor for coding agents.** Graft enforces read policy so agents consume the smallest structurally correct view of a codebase instead of dumping raw files into their context window.

AI coding agents read files the same way a first-year developer does: grab the whole thing, every time. A 2,000-line module goes straight into the context window. So does the lockfile. So does the compiled output. So does the `.env`.

Graft sits between your agent and your repository to fix that automatically:
