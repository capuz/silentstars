---
repo: "lucas-rus/seamlock"
name: "seamlock"
description: "Contract-level coherence for parallel AI coding agents: symbol-level coordination, contract-change notices and speculative integration (Rust)"
readmeQualityOk: true
url: "https://github.com/lucas-rus/seamlock"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["ai-agents", "claude-code", "coding-agents", "git", "merge-conflicts", "multi-agent", "rust", "software-engineering", "tree-sitter", "cursor"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-18T18:56:42Z"
lastCommitAt: "2026-12-08T18:02:59Z"
lastReleaseAt: "2026-11-30T01:00:57Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["lucas-rus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1463213313/84468fd2-99d5-457d-b362-9dae30e21590"
---

---

**Seamlock** is a fast, local Rust coordination engine, interactive TUI hub, and 16-tool [MCP](https://modelcontextprotocol.io) server for running **multiple AI coding agents in parallel on the same repository**—whether interactively in separate terminals/editors (**Claude Code, OpenCode, Cursor, Codex CLI, Antigravity, Windsurf, Gemini CLI, VS Code / Copilot**) or autonomously in headless swarms—without merge conflicts or silent cross-file breakage.

Instead of coarse whole-file locks or expensive post-hoc merge agents, Seamlock parses **11 languages + 4 schema formats** with tree-sitter, tracks **symbol contracts** (signatures, types, exports, schemas, HTTP routes) and **live edit regions** across git worktrees, warns affected agents before they write conflicting code, and verifies every merge before it lands.

---

## Quick Start

Install Seamlock on macOS, Linux, or Windows:
