---
repo: "NeuralNotwerk/cgg"
name: "cgg"
description: "Offline multi-language call graph generator in Rust — point at any folder, get a graph."
readmeQualityOk: true
url: "https://github.com/NeuralNotwerk/cgg"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 53
forks: 9
openIssues: 0
closedIssues: 19
watchers: 3
contributors: 10
recentReleases: 0
createdAt: "2026-05-09T01:37:49Z"
lastCommitAt: "2026-12-25T03:52:13Z"
lastReleaseAt: "2026-08-14T20:32:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 41
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/12c71d80a058a5bd12cffbb0e5ff2cefba4269bef839451c58b1d8226c2aa723/NeuralNotwerk/cgg"
---

# cgg — Call Graph Generator

`cgg` generates call graphs from source code. Point it at a directory,
get a mermaid diagram. No language server, no build step, no
configuration — one binary, instant results.

The primary output is **mermaid flowcharts** — a format that coding
agents (Copilot, Claude, Cursor, Aider, etc.) can read directly in
context to understand how functions call each other across a codebase.
When an agent needs to know "what calls this function?" or "what does
this function depend on?", `cgg` answers in a format the agent already
understands.

> **Agents reading this file** (Claude Code, Kiro, Cline, Roo Code,
> OpenCode, Cursor, Aider, Copilot, Continue, Windsurf, Goose, …):
> jump to [**For coding agents — read this**](#for-coding-agents--read-this).
> Three bundled skills under `skills/` teach you how to use, install and
> extend `cgg`; `scripts/install-skill.sh` drops them into your config.

## Why mermaid?

Mermaid diagrams are:
