---
repo: "yiheng8023/claude-chinese"
name: "claude-chinese"
description: "Chinese localization for Claude Desktop. Supports Windows x64 (Squirrel) and compatible macOS/Linux installations."
originalDescription: "Chinese localization for Claude Desktop. Supports Windows x64 (Squirrel) and compatible macOS/Linux installations."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yiheng8023/claude-chinese"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["chinese", "claude", "claude-code", "claude-desktop", "cowork", "deepseek", "electron", "i18n", "localization", "zh-cn"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-23T02:06:24Z"
lastCommitAt: "2026-12-04T04:42:58Z"
lastReleaseAt: "2026-08-23T08:27:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["yiheng8023"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f1196a9cea143eabb9016e712bcceaffb220511caa0d2ee75249a3299c21d9f/yiheng8023/claude-chinese"
discussionCount: 0
---

# Claude Desktop Chinese Localization Toolkit (Claude Chinese Toolkit)

A resumable Chinese localization toolkit for Anthropic **Claude Desktop**. The Windows adaptation version is **18.35363.0**.

> **Windows 10 / 11 (x64)**: please download [Anthropic Claude Desktop Win32 (Squirrel) version](https://releases.claude.com/api/desktop/win32/x64/exe/latest/redirect), then install the localization following the [Windows quick start](#windows).

---

## 🌟 Core Features

- **Reuses native i18n**: Incrementally generates Chinese resources and keeps the official English as a fallback.
- **Terminology rules preserved**: Distinguishes Diff from Change and Branch from Fork. Configuration keys, model IDs, protocol names, etc. are kept in English according to context.
- **Four-layer glossary**: Shell, Ion, dynamic model descriptions, and collapsed long documents, retaining historical compatible translations and contextual terminology rules.
- **Collapsed body text check**: Verifies the 203 "Learn more" references and 198 distinct body articles in the current Windows version, preserving configuration keys, code, and links.
