---
repo: "tazwaryayyyy/memoire-ai"
name: "memoire-ai"
description: "Local-first semantic memory engine and MCP server for AI coding agents: SQLite + ONNX, zero cloud or LLM calls."
readmeQualityOk: true
url: "https://github.com/tazwaryayyyy/memoire-ai"
homepage: "https://pypi.org/project/memoire-mcp/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [47, 45]
topics: ["mcp", "ai-agents", "claude-code", "cursor", "local-first", "mcp-server", "rust-lang", "semantic-memory"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-04-10T13:12:18Z"
lastCommitAt: "2026-11-28T12:08:33Z"
lastReleaseAt: "2026-11-26T08:20:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 48
maintainers: ["tazwaryayyyy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1206991675/e4b61bbe-9d4d-4229-ba52-254b9c1106ec"
discussionCount: 1
---

# Memoire

> Local-first semantic memory engine and MCP server for AI coding agents.

> **Status: `0.1.0` (alpha) — published on [PyPI (`memoire-engine` / `memoire-mcp`)](https://pypi.org/project/memoire-mcp/), [crates.io (`memoire-engine`)](https://crates.io/crates/memoire-engine), and the [Official MCP Registry](https://registry.modelcontextprotocol.io/).**
> Prebuilt Python wheels cover Linux `x86_64` (`manylinux_2_28`), macOS `arm64`, and
> Windows `x86_64` only. The unrelated PyPI project `memoire` is a different package; do not
> install it expecting this one.
>
> The central idea (trust that rises or falls with task outcomes) is **not yet
> empirically validated**. A pre-registered held-out run (Step 8d) did not show an
> accuracy improvement: see [Evidence so far](#evidence-so-far) and
> [Known Limitations](#known-limitations).

Memoire stores short lessons from agent runs in a local SQLite file, retrieves them by
embedding similarity, and keeps a per-memory trust value that you can move up or down
by reporting whether a recalled lesson helped. Several agents or tools can share one
database through namespaces.

## Why

AI coding agents repeat mistakes across sessions:
