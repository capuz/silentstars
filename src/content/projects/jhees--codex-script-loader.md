---
repo: "JHees/codex-script-loader"
name: "codex-script-loader"
description: "Native Windows script loader for Microsoft Store Codex."
readmeQualityOk: true
url: "https://github.com/JHees/codex-script-loader"
language: "C#"
languages: ["C#", "JavaScript"]
languagePcts: [54, 40]
topics: ["cdp", "codex", "dotnet", "msix", "script-loader", "windows"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-26T11:54:54Z"
lastCommitAt: "2026-12-14T09:47:58Z"
lastReleaseAt: "2026-09-10T05:42:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 25
maintainers: ["JHees"]
openGraphImageUrl: "https://opengraph.githubassets.com/5113026c105f12fbb97c3c634db6e2adc48da014784c8c63fbd0330fabdb6fe6/JHees/codex-script-loader"
---

# Codex Script Loader

**Open Codex for user scripts, with automatic injection, reload, and cleanup.**

**English** · [简体中文](https://github.com/JHees/codex-script-loader/blob/HEAD/README.zh-CN.md)

Codex Script Loader starts Codex with a local Chrome DevTools Protocol (CDP) debugging endpoint and loads user-installed renderer scripts. It manages the full script lifecycle automatically: discovery, manifest and hash validation, permission setup, injection into current and future documents, in-place reload, cleanup, and shutdown with Codex.

Windows uses the native .NET 10 background host with no console or tray icon and is the tested primary platform. macOS uses the Node.js live runtime; the implementation is available but has not yet been tested on macOS hardware.
