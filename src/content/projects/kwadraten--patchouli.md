---
repo: "kwadraten/patchouli"
name: "patchouli"
description: "Experimental desktop literature manager (WIP)"
originalDescription: "实验性的桌面端文献管理器（WIP）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kwadraten/patchouli"
language: "C#"
languages: ["C#"]
languagePcts: [95]
stars: 5
forks: 1
openIssues: 20
closedIssues: 46
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-29T09:08:28Z"
lastCommitAt: "2026-12-27T15:38:50Z"
lastReleaseAt: "2026-09-12T12:00:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 90
undervaluedScore: 54
maintainers: ["kwadraten", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8d352c533e518ee04fd8ab2c068ac8e776181c75e9c949e16d6ae544e415b9e/kwadraten/patchouli"
---

## Download and Changelog

Current version: **0.5.0** (in development). Published installers can be downloaded from [GitHub Releases](https://github.com/kwadraten/patchouli/releases) for Windows x64, macOS Apple Silicon, and Linux deb, rpm, AppImage, and Flatpak.

For release notes, see the [Changelog](https://github.com/kwadraten/patchouli/blob/HEAD/Changelog.md), or open it from the app menu bar under "Settings → Changelog".

## Features

- It never moves, renames, or takes over your source PDF files. The project tracks PDF locations by file hash, so files stay wherever you keep them.
- Mistakes in OCR recognition aren't wasted. Text, tables, types, order, and bbox enter a page-level immutable bounding box tree, and the PDF workbench lets you keep correcting in a draft before committing.
- An MCP server with a virtual file system and structured tools lets external AI agents progressively explore and maintain your literature library, the way they would explore a codebase.
- The first screen, OCR ingestion, MCP reads, and PDF viewing all share caching, batching, lazy validation, and performance regression baselines, so large libraries don't get slower over time.
