---
repo: "s0lda/hadron"
name: "hadron"
description: "Isolated git worktrees, OS sandboxing, AST edit-by-hash MCP and an automated Merge Gate for parallel AI coding agents (Rust / GPUI)."
readmeQualityOk: true
url: "https://github.com/s0lda/hadron"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["ai-agents", "developer-tools", "gpui", "multi-agent", "rust", "acp", "agent-client-protocol", "ai-coding", "mcp", "model-context-protocol"]
stars: 35
forks: 8
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-26T21:42:34Z"
lastCommitAt: "2026-12-16T16:42:13Z"
lastReleaseAt: "2026-08-20T16:25:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 42
maintainers: ["s0lda"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1313182462/c0c51f6b-436d-4dc8-82ca-18462e707f39"
fundingLinks: ["GITHUB:https://github.com/s0lda"]
---

# Hadron

**Isolated git worktrees, OS sandboxing, and an automated Merge Gate for parallel AI coding agents.**

---

## The Problem

Running multiple AI coding agents on the same repository usually breaks in two ways: agents overwrite each other's files in a shared working tree, and untested edits land directly on your active branch.

Hadron is a Rust workspace (`hadron` desktop GUI in GPUI, `hadron-gluon` daemon, and `hadron-forge-mcp` tool server) that coordinates multiple agents over a plain append-only log (`.hadron/field.jsonl`) while keeping every edit isolated until it passes a Merge Gate.
