---
repo: "AnkurAlpha/fimloom.nvim"
name: "fimloom.nvim"
description: "Local-first inline code completion for Neovim, powered by Ollama or llama.cpp"
readmeQualityOk: true
url: "https://github.com/AnkurAlpha/fimloom.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-19T08:06:39Z"
lastCommitAt: "2026-12-22T20:15:18Z"
lastReleaseAt: "2026-09-05T16:44:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 15
maintainers: ["AnkurAlpha"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ff6558bff1612d2b8c116c397a563659755edd7efc43fc49f6fe6f490908437/AnkurAlpha/fimloom.nvim"
---

# FIMLoom.nvim

Local-first inline code completion for Neovim.

FIMLoom sends bounded code before and after the cursor to an Ollama or
llama.cpp endpoint, then previews the result as non-editing ghost text. It is
designed for local inference: no account, API key, cloud service, telemetry, or
automatic model download is required.

> **Important**
>
> FIMLoom is an early project. The `v0.1.x` API focuses on one job—fast,
> cancellable fill-in-the-middle completion—and intentionally excludes chat,
> agents, repository indexing, and cloud providers.
