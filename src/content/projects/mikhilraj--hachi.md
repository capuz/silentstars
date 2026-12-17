---
repo: "mikhilraj/hachi"
name: "hachi"
description: "Multi-platform Hexagonal DDD code-generation stack, validators, CLI, and scoped MCP server"
readmeQualityOk: true
url: "https://github.com/mikhilraj/hachi"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [61, 28]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-08T03:04:00Z"
lastCommitAt: "2026-12-17T11:26:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["mikhilraj"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5925073686a42182057e8d9227a907b04e1dade61c9bb0494294e614bfa2b26/mikhilraj/hachi"
---

# hachi

**Multi-platform Hexagonal DDD code-generation stack, target-scoped MCP server, and mechanical architecture gates.**

Created and maintained by **Rusty**.

[Why `hachi`](#why-hachi) · [How It Works](#how-it-works) · [Quick Start](#quick-start) · [MCP Setup](#connect-your-coding-agent-hachi-mcp) · [Targets](#supported-targets) · [Docs](#documentation--explorers) · [License](#license--attribution)

---

## Why `hachi`?

- **Versioned architectural source of truth**: Consumer repositories pin a stack release in `.code-generation-config/hachi.toml` (backed by a shared, read-only local cache) or vendor it via `git subtree`, keeping `config/` and `product/` cleanly separated from stack upgrades.
- **Target-scoped MCP context**: Instead of loading every platform rule into an agent's context window, `hachi mcp` filters rules, templates, folder maps, and checklists strictly to `product/product.toml [targets] active` (plus `_cross_target`).
- **Unified cross-target contracts**: `_cross_target/` acts as the single arbiter for wire schemas, error codes, C ABI / UniFFI boundaries, naming, observability, security, and comment rendering across all 15 platforms.
