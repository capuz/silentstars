---
repo: "five-zombie/mcp-stio"
name: "mcp-stio"
description: "MCP Studio — Rust-powered Model Context Protocol (MCP) server for multi-agent coding orchestration, featuring an AST-aware virtual editor, intent-driven task board, bundled SQLite, and guarded Git/GitHub workflows."
readmeQualityOk: true
url: "https://github.com/five-zombie/mcp-stio"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["coding-agents", "mcp", "mcp-server", "mcp-tools"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-04T18:01:47Z"
lastCommitAt: "2026-12-27T16:34:22Z"
lastReleaseAt: "2026-12-27T15:07:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/ca767054b01f917741b6011ece071ba639a888a7063ba310e424a563c23bce0f/five-zombie/mcp-stio"
---

# MCP Studio

MCP Studio is a native **Rust** MCP server (single binary, no Node.js runtime, no CDN, with bundled SQLite) for multi-agent AI collaboration on one or more projects:

- **Guided Workflow, Built-in MCP Skills & Sprint/Milestone Plans (D32, D36):** role-aware `workflow.status` orientation (`lead_planner` vs `worker`, `bootstrap_knowledge` → `planning` → `execution` → `review_and_sync`), full JSON Schemas on `tools/list`, built-in MCP Prompts (`mcp-studio-*`) & Resources (`mcp-studio://skills/*`), 3-tier `.knowledges/` scaffolding (`knowledge.scaffold`), and multi-ticket `Plan` creation, cross-ticket readiness validation, operator approval gate, and atomic batch promotion (`plan.create` → `plan.validate` → `plan.promote`).
- **Intent-Driven Task Board & Manifests (D23, D24, D27, D31):** declarative `ticket_type` (`feature` | `refactor` | `bugfix` | `cleanup`) and `files` manifest (`create` | `update` | `delete` + optional AST `symbol`), eager atomic locking on `ticket.claim`, dependency DAG, live symbol contracts, ping-pong detection, operator early-action notes, and automatic `.knowledges/` sync on deletion.
