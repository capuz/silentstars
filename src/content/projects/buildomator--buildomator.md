---
repo: "buildomator/buildomator"
name: "buildomator"
description: "Structured plan/execute/verify coding workflow for Claude Code: atomic commits, MCP-backed state, ~92% lower per-turn token overhead, native convention + drift-detection safeguards, and an ASD-STE100 (Simplified Technical English) anti-slop docs gate. A Claude Code-native evolution of GSD and VibeDrift."
readmeQualityOk: true
url: "https://github.com/buildomator/buildomator"
homepage: "https://www.buildomator.com"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [55, 44]
topics: ["code-ge", "context-engineering", "token-optimization", "vibe-coding", "vibecoding", "ai-coding-agents", "ai-slop", "anti-slop", "asd-ste100", "claude-code"]
stars: 104
forks: 16
openIssues: 6
closedIssues: 26
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-06T17:56:29Z"
lastCommitAt: "2026-12-22T20:13:27Z"
lastReleaseAt: "2026-05-02T00:53:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 39
maintainers: ["jnuyens"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1203089694/a161a811-33d1-4823-bd94-3f5eca1c935a"
---

# Buildomator for Claude Code

**Plugin version:** `4.1.0`

**Buildomator** (formerly [gsd-plugin](https://github.com/jnuyens/gsd-plugin)) is a Claude Code plugin that plans, executes, and verifies your work. It asks you only about the real design and architecture decisions that need your judgment, then carries out the rest on its own. Each step runs in its own focused subcontext, so token use stays low even on long projects.

Buildomator is a performance-optimized evolution of GSD for Claude Code: it cuts per-turn token overhead by ~92%, keeps project state in an MCP-backed store, and auto-resumes across `/compact` so a compaction never loses your place.

Project home and docs: [buildomator.com](https://buildomator.com).

## Installation

GSD Plugin installs *inside* a Claude Code session, not from your host shell. If you have never used Claude Code plugins before, follow these steps in order.
