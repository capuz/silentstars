---
repo: "RenKOFFF/Simply-Localize-Localization-System-for-Unity"
name: "Simply-Localize-Localization-System-for-Unity"
description: "A simple localization system for Unity"
readmeQualityOk: true
url: "https://github.com/RenKOFFF/Simply-Localize-Localization-System-for-Unity"
language: "C#"
languages: ["C#"]
languagePcts: [94]
topics: ["asset", "localization", "plugin", "unity", "unity3d"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2024-06-24T21:51:04Z"
lastCommitAt: "2026-12-01T09:07:18Z"
lastReleaseAt: "2026-11-24T11:08:10Z"
status: "thriving"
tags: []
healthScore: 75
undervaluedScore: 42
maintainers: ["RenKOFFF"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1415d38c375994e687bd762f88983a77afa2d6c8a166e98ffb405eb077811e7/RenKOFFF/Simply-Localize-Localization-System-for-Unity"
---

# Simply Localize

Simply Localize translates text and Unity assets. A project can use one language for its menus and subtitles and another for voice. Small games can keep everything in the default channel and content set.

[Русский](https://github.com/RenKOFFF/Simply-Localize-Localization-System-for-Unity/blob/HEAD/README_RU.md) · [Changelog](https://github.com/RenKOFFF/Simply-Localize-Localization-System-for-Unity/blob/HEAD/CHANGELOG.md)

[Installation](#installation) · [Quick start](#quick-start) · [Editor](#editor-window) · [Runtime API](#runtime-api) · [Formatting](#pluralization--parameters) · [Upgrading](#upgrading-from-202)

## Installation

This guide covers **2.2.0**. OpenUPM installs the published release. To install from a local checkout, select **Package Manager → + → Install package from disk** and open `src/SimplyLocalize/package.json`.

### Via OpenUPM

**Option A — OpenUPM CLI** (recommended):

```bash
npm install -g openupm-cli
openupm add com.renkoff.simply-localize
```

**Option B — manually via `Packages/manifest.json`**:

1. Add a scoped registry entry:
