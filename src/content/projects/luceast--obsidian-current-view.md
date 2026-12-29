---
repo: "LucEast/obsidian-current-view"
name: "obsidian-current-view"
description: "Automatically set the view mode (Reading, Live Preview, Source) for notes in Obsidian using folder rules, file patterns, or frontmatter."
readmeQualityOk: true
url: "https://github.com/LucEast/obsidian-current-view"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["obsidian", "obsidian-md", "obsidian-plugin", "typescript", "view"]
stars: 29
forks: 4
openIssues: 3
closedIssues: 18
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2025-05-17T19:51:21Z"
lastCommitAt: "2026-12-29T11:59:12Z"
lastReleaseAt: "2025-06-28T22:06:54Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 83
undervaluedScore: 59
maintainers: ["LucEast", "renovate[bot]", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/75a361ec91b60d0c9d0506bda8b02074a92eca02872a07828d278749d9c215f7/LucEast/obsidian-current-view"
fundingLinks: ["GITHUB:https://github.com/LucEast"]
discussionCount: 0
---

# Current View for Obsidian

---

## ✨ Features

### 📖 Automatic View Mode Control
Automatically applies the right view mode when opening notes based on your rules:
- **Reading mode** for documentation and finished content
- **Live Preview** for active note-taking
- **Source mode** for templates and technical notes

### 🎯 Flexible Rule System
Configure view modes based on:
- **📁 Folder paths** – All notes in `Templates/` open in Source mode
- **🔍 File patterns** – Match files using RegEx (e.g., all daily notes), with a live count of matching notes
- **🏷️ Tag rules** – Match notes by Obsidian tags (e.g., all notes tagged `sent` open in Reading mode)
- **📋 Frontmatter** – Per-note control with custom metadata field

### 🔒 Quick Lock from Context Menu
Right-click any file or folder in the File Explorer or [Notebook Navigator](https://github.com/johansan/notebook-navigator) to instantly lock it to a specific view mode.

### ⌨️ Commands
Available in the command palette while a note is open. You can assign hotkeys to them in Obsidian's settings.
