---
repo: "Sinity/polylogue"
name: "polylogue"
description: "A local evidence system for AI work—unifying ChatGPT, Claude, Codex, Gemini, and agent histories into one searchable, auditable archive."
readmeQualityOk: true
url: "https://github.com/Sinity/polylogue"
homepage: "https://sinity.github.io/polylogue/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ai-agents", "ai-observability", "audit-trail", "chatgpt", "claude", "codex", "conversation-history", "digital-archive", "full-text-search", "gemini"]
stars: 18
forks: 5
openIssues: 2
closedIssues: 880
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-04-07T10:44:46Z"
lastCommitAt: "2026-12-16T01:01:11Z"
lastReleaseAt: "2026-07-17T20:28:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["Sinity"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d5478b7e18e85018ccf617f8280706ed18e4cf65f995cd959a424d8edcc45bd/Sinity/polylogue"
---

# Polylogue

Polylogue is a local archive and web UI for AI work. It captures every
session you have with AI tools (Claude Code, Codex, Gemini CLI and other coding
agents through their own files and hooks; ChatGPT, claude.ai, AI Studio and
other web chats through their exports and a browser extension), keeps the
original bytes, parses them into one model of sessions and their lineage, and
lets you and your agents search, read, measure and annotate that history from
the command line, over MCP or in a web web UI. Agents are first-class users:
they get the same powers as you, and every session can start with a brief
drawn from the archive.

Polylogue runs locally in standalone mode, with SQLite and its own byte store.
The planned [primary mode](https://github.com/Sinity/polylogue/blob/HEAD/docs/primary-mode.md) stores bytes through Sinex
and ships Polylogue's record after local commit. Both designs build the local
search index from that record.

## Install

With Nix:

```sh
nix build github:Sinity/polylogue      # the package, at ./result/bin/polylogue
nix develop                             # a development shell
```
