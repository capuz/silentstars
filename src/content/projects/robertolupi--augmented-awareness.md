---
repo: "robertolupi/augmented-awareness"
name: "augmented-awareness"
description: "Augmented Awareness is a set of tools for offline-first or local-first, quantified self projects. It currently supports keeping and analyzing the content of one's diary (markdown files) using LLMs."
readmeQualityOk: true
url: "https://github.com/robertolupi/augmented-awareness"
homepage: "https://rlupi.com/series/aww"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [42, 39]
stars: 18
forks: 0
openIssues: 0
closedIssues: 18
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2025-03-29T14:24:54Z"
lastCommitAt: "2026-12-29T10:25:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 60
maintainers: ["robertolupi"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e16aa3362beda6e4d28c47da99e409a1e5c62fe4286096b69334083a046d158/robertolupi/augmented-awareness"
---

# Augmented Awareness

A tool to summarize insights from journal entries in an Obsidian vault.

See AGENTS.md for more information.

## Read-only MCP server

Launch `.venv/bin/aww-mcp --config /absolute/path/to/profile.toml --profile reflection` after `uv sync`. See the [sample policy and tool examples](https://github.com/robertolupi/augmented-awareness/blob/HEAD/doc/python-mcp-design.md#run-the-stdio-server) and [LM Studio profiles](https://github.com/robertolupi/augmented-awareness/blob/HEAD/doc/lm-studio/README.md). The Python server replaces `journal mcp`. The Go CLI and TUI remain available for interactive use.

## Retrospective context

With a tool-capable model, set `follow_links = true` in `aww.toml` for direct wikilinks and `retro_tools = true` for tasks, enclosing plans, the preceding review, logged minutes and numeric daily metrics. Both options default to off. Set `journal_section` to your time log heading if it differs from `Journal and events`. The [Obsidian plugin](https://github.com/robertolupi/augmented-awareness/blob/HEAD/obsidian-plugin/README.md) combines both options under **Retrospective tools**.
