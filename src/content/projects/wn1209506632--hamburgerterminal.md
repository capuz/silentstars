---
repo: "wn1209506632/HamburgerTerminal"
name: "HamburgerTerminal"
description: "Dual-pane file manager for Android | Native C++ scanning engine | Built-in terminal | Deep Root/SELinux support | Multi-layer archive extraction"
originalDescription: "Android 双栏文件管理器 | C++ 原生扫描引擎 | 内置终端 | Root/SELinux 深度支持 | 多层归档解压"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wn1209506632/HamburgerTerminal"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [95]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-07-01T20:31:45Z"
lastCommitAt: "2026-12-04T04:41:41Z"
lastReleaseAt: "2026-12-04T04:42:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 41
maintainers: ["wn1209506632"]
openGraphImageUrl: "https://opengraph.githubassets.com/94f4c0454ced66ca8432f4119f70ffc77e049c99c5a05f0ed8e864e0a97b5dfd/wn1209506632/HamburgerTerminal"
---

# HamburgerTerminal — Hamburger Manager

A dual-pane Android file manager for advanced users, with a built-in real PTY terminal and deep Root privilege integration. It uses a native C++ scanning engine, supports SELinux-restricted directory operations, and handles multi-layer archive extraction. Interaction behavior is aligned with the MT Manager manual specifications.

## Features

### File Management

- **Dual-pane layout**: The left and right panes navigate independently, and single-pane mode can be toggled. Back / Forward and "Go up" are three separate actions that do not get mixed up.
- **Swipe multi-select**: Swiping left or right on a file row starts a selection, and swiping up or down selects continuously. Vertical scrolling does not trigger accidental selections. Ranges are computed by actual row index, so long file names do not select the wrong row.
- **Five-button toolbar**: In multi-select mode, the bottom bar shows "Select All / Invert / Cancel / Select by Type / Select Range". Select by Type selects all items sharing the extension of the first selected item. Select Range sets a start point and then an end point, selecting the entire closed interval.
