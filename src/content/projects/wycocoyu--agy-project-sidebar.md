---
repo: "wycocoyu/agy-project-sidebar"
name: "agy-project-sidebar"
description: "Persistent Project, Requirement & Session tree sidebar plugin for Antigravity (agy) via Sidecar + CDP runtime injection"
originalDescription: "Persistent Project, Requirement & Session tree sidebar plugin for Antigravity (agy) via Sidecar + CDP runtime injection"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wycocoyu/agy-project-sidebar"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
stars: 5
forks: 0
openIssues: 6
closedIssues: 15
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-15T15:50:48Z"
lastCommitAt: "2026-12-29T11:29:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 49
maintainers: ["wycocoyu"]
openGraphImageUrl: "https://opengraph.githubassets.com/3724d27db0a6eae59684997d08819b55105ff5b94452f018ecfa8d3d706ddbea/wycocoyu/agy-project-sidebar"
---

# AGY Project Sidebar

[English](https://github.com/wycocoyu/agy-project-sidebar/blob/HEAD/README.en.md)

An extension plugin for the official Antigravity `Display Options -> Group By` menu and the session-row right-click menu. It does not add a separate sidebar. It provides **multi-select combined grouping + Topics**, built on **AGY's native Sidecar (`restart_policy: "always"`) + local loopback CDP runtime injection** (`DevToolsActivePort`).

## Why it never disappears after restarts and upgrades

The old approach modified the binary inside `/Applications/Antigravity.app` and injected regex replacements into the obfuscated `main.js`. Every automatic app update overwrote those changes and broke the obfuscated identifiers.

This plugin does not touch the `/Applications/Antigravity.app` package at all. It is installed at `~/.gemini/config/plugins/agy-project-sidebar/` and directly extends the official `Group By` menu. It coexists with [`wycocoyu/agy-context-dashboard`](https://github.com/wycocoyu/agy-context-dashboard) with zero conflicts and is preserved permanently across upgrades.
