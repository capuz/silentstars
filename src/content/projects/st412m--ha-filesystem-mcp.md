---
repo: "st412m/ha-filesystem-mcp"
name: "ha-filesystem-mcp"
description: "Home Assistant app (add-on) that exposes one directory as an MCP server: Claude and other clients read, search and edit files, read PDFs and query SQLite read-only. Built for a Karpathy-style LLM wiki, works for any file tree."
readmeQualityOk: true
url: "https://github.com/st412m/ha-filesystem-mcp"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [58, 26]
topics: ["claude", "filesystem", "home-assistant", "home-assistant-addon", "llm-wiki", "mcp", "mcp-server", "model-context-protocol", "sqlite", "ai-memory"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-19T15:57:34Z"
lastCommitAt: "2026-12-13T18:05:34Z"
lastReleaseAt: "2026-07-21T11:14:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 31
maintainers: ["st412m"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e205a6c4cc07dd9857f1826686f2482110ff494a7d4d43f331c8a3eb24ccfb8/st412m/ha-filesystem-mcp"
---

# Filesystem MCP Server — Home Assistant App

A Home Assistant app that runs [Everkeep](https://github.com/st412m/everkeep) on your Home Assistant server: one folder (the "vault") under `/media` or `/share` that Claude and other AI clients read and edit through the [Model Context Protocol](https://modelcontextprotocol.io), under write policies you set on the **Vault policies** page in the sidebar. The tools read, search and edit text files, read PDF, Word, Excel and other documents, and query SQLite databases read-only. Drop contracts, invoices or manuals into the vault as they are, and the assistant searches all of them at once and tells you the file and the page where it found the answer.

Home Assistant's built-in MCP Server integration exposes entities and Assist. This app exposes files instead, and the two work side by side.

## Requirements

| | |
|---|---|
| Home Assistant | OS or Supervised — anything that runs apps through Supervisor |
| Architecture | amd64, aarch64 (Raspberry Pi 4/5) |
| Network | port 3100/tcp; for claude.ai, a public HTTPS address in front of it |
| Storage | a directory under `/media` (for example a USB drive) or `/share` |
