---
repo: "weby-homelab/power-framework"
name: "power-framework"
description: "Local-first control plane for verifiable AI-assisted software engineering and Linux operations with structured knowledge substrate"
readmeQualityOk: true
url: "https://github.com/weby-homelab/power-framework"
homepage: "https://weby-homelab.github.io/power-framework/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["ai-agents", "knowledge-management", "llm-wiki", "mcp", "obsidian", "okf", "para", "python", "second-brain", "execution-rules"]
stars: 25
forks: 1
openIssues: 2
closedIssues: 73
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-07-02T09:50:59Z"
lastCommitAt: "2026-12-10T15:51:39Z"
lastReleaseAt: "2026-07-03T16:47:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 45
maintainers: ["weby-homelab", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/90221b49172a1b94014b8bdaefe1bf7bf57d89c34483881c6e9631f34a082e3e/weby-homelab/power-framework"
fundingLinks: ["CUSTOM:https://github.com/weby-homelab"]
---

# P.O.W.E.R. — Local-First Verifiable AI Engineering Control Plane

**Search a local Markdown vault, open the source behind a result, govern autonomous tool execution via a single-writer Rust daemon (`powerd`), and share one canonical state between humans and AI agents.**

In `v3.8.3` (hybrid architecture introduced in `v3.8.0` / `ADR-0009`), P.O.W.E.R. combines the native Rust control plane (`powerd`, `power-ledger`, `power-broker`, `power-mcp`, `power`) with the optional Python knowledge sidecar (`power-knowledge` over OpenAI-compatible SPI) and the transition Python runtime (`power-framework` CLI/MCP). Agents connect via synchronous stdio (`power mcp-proxy` / legacy `power-mcp`) or Streamable HTTP MCP `2026-07-28`; humans use CLI or the thin static Web SPA container (`deploy/web/`, zero host SQLite/vault bind-mounts).

The Obsidian Second Brain is a first-class supported data substrate and memory tier within the control plane, providing structured knowledge retention, OKF frontmatter validation, and hybrid Graph RAG retrieval without usurping canonical authority.

---
