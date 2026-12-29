---
repo: "nakashima-takeo/orbe"
name: "orbe"
description: "Orbe — public subset"
originalDescription: "Orbe — public subset"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/nakashima-takeo/orbe"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
stars: 7
forks: 3
openIssues: 100
closedIssues: 205
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-21T12:51:12Z"
lastCommitAt: "2026-12-29T12:43:59Z"
lastReleaseAt: "2026-09-07T08:37:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 54
maintainers: ["nakashima-takeo"]
openGraphImageUrl: "https://opengraph.githubassets.com/dacda9085838b3ff859093df0ce6eff436335482fdfa528ec856a15f3044e7e0/nakashima-takeo/orbe"
---

# Orbe

**A macOS native terminal that supports parallel development with AI coding agents**

[Install](#インストール) · [Features](#機能) · [Shortcuts](#キーボードショートカット) · [CLI・MCP](#cli-と-mcp) · [Development docs](https://github.com/nakashima-takeo/orbe/blob/HEAD/docs/README.md)

Orbe is a terminal that handles preparing workspaces, launching agents, and checking whether agents are waiting for input or have finished, all in one place. Press `⌘⇧X` and either choose a branch, Issue, or PR, or type a new branch name. Orbe then prepares a Git worktree and opens a tab with the agent launched. When you work on multiple projects in parallel, you can also see the status of each agent in a single list.

The terminal engine is **libghostty** from [Ghostty](https://ghostty.org). It renders with Metal, and the app's UI is implemented with SwiftUI / AppKit.

## Installation

The supported distributed app is **macOS 15.7 or later / Apple Silicon**.

1. Download the `.dmg` from the Assets of the [latest release](https://github.com/nakashima-takeo/orbe/releases/latest).
2. Open the DMG and drag `Orbe.app` to Applications.
