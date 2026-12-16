---
repo: "dcog989/Cliptoo"
name: "Cliptoo"
description: "Cliptoo: the advanced clipboard manager for Linux."
readmeQualityOk: true
url: "https://github.com/dcog989/Cliptoo"
homepage: "https://dcog989.github.io/Cliptoo/"
language: "Rust"
languages: ["Rust", "Slint"]
languagePcts: [70, 23]
topics: ["clipboard", "clipboard-history", "clipboard-manager", "desktop-app", "windows"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-08-24T11:43:49Z"
lastCommitAt: "2026-12-16T16:26:45Z"
lastReleaseAt: "2025-09-28T14:12:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 67
maintainers: ["dcog989", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1043678241/3457031e-5004-4970-8c0e-0d45f5cc5cbf"
discussionCount: 0
---

# Cliptoo

 Advanced clipboard manager for Linux KDE. Use your clip history as a library of things. Small footprint, fast performance.

    

## Features

### Performance

- **Persistent History:** SQLite FTS5 search with prefix matching.
- **Fast Search:** Real-time filtering with match highlighting.
- **Virtualized Scrolling:** only visible rows are rendered.
- **Deduplication:** SHA-256 hashing skips repeat copies.

### Clipboard & Paste

- **Capture:** text, rich text, HTML, images, and file paths.
- **Paste:** Enter pastes via an `evdev` virtual keyboard; optional plain-text mode.
- **Global Hotkey:** toggle the window via keyboard shortcut (default `Ctrl+Alt+Q`).
- **Action Shortcuts:** assign in-app keys to clip actions and Format transforms in Settings → Shortcuts.
- **Quick Paste:** hold Right Alt (default, configurable) and press `1`–`9`.
