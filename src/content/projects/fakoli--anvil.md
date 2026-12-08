---
repo: "fakoli/anvil"
name: "anvil"
description: "Anvil — local-first, runtime-neutral project state for humans and AI coding agents (beta)."
readmeQualityOk: true
url: "https://github.com/fakoli/anvil"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 8
forks: 0
openIssues: 1
closedIssues: 42
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-18T08:33:00Z"
lastCommitAt: "2026-12-08T18:01:15Z"
lastReleaseAt: "2026-08-08T15:15:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 51
maintainers: ["fakoli"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4829fbaf6ee99bcec983372e8db202264f46b0992ee708495436b0f856b1f04/fakoli/anvil"
---

# Anvil State

**The system of record for agent teams.**
Agents come and go. The record stays.

---

Anvil State is an open-source, local-first ledger for AI coding agents. Requirements,
tasks, claims, and evidence live in one place on your machine, outside any
harness, so Claude Code, Codex, Cursor, and a shell loop can work the same plan
without overwriting each other. Every harness reaches that state through the
same two doors: a CLI (`anvil`) and an MCP server (`anvil-mcp`).

The product and PyPI distribution are **Anvil State** (`anvil-state`). Existing projects keep the same `anvil` command, MCP configuration, and stored data. See the [naming and compatibility guide](https://github.com/fakoli/anvil/blob/HEAD/docs/reference/product-names.md).

It is for developers who run more than one coding agent, or one agent across
many sessions.

> **Beta — v0.6.36.** The core loop is stable and dogfooded; some command
> surfaces may change before 1.0.
