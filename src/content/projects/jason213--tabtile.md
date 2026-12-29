---
repo: "Jason213/TabTile"
name: "TabTile"
description: "Window layout shortcuts and a window switcher for macOS and Windows"
readmeQualityOk: true
url: "https://github.com/Jason213/TabTile"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["alt-tab", "macos", "rust", "window-manager", "window-switcher", "windows"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-12-06T10:33:55Z"
lastCommitAt: "2026-12-29T11:08:55Z"
lastReleaseAt: "2026-12-25T16:26:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["Jason213", "Digman"]
openGraphImageUrl: "https://opengraph.githubassets.com/37b58c4eac0390b305ca4cabcc4e1de2d1acb20471a530f941538facafeb0e77/Jason213/TabTile"
---

# TabTile

[简体中文](https://github.com/Jason213/TabTile/blob/HEAD/README.zh-CN.md)

TabTile arranges windows with keyboard shortcuts and switches between individual windows, on both macOS and Windows.

## Why TabTile

- **One app for layout and switching.** Snap windows into place with shortcuts and switch between windows with ⌘Tab or Alt+Tab, without running two separate tools.
- **Built for macOS and Windows.** Both platforms share the core layout, switching, and settings experience: a universal build for Apple Silicon and Intel Macs, and native x64 and ARM64 builds for Windows. Default shortcuts follow each platform's conventions.
- **Light on resources.** Written in Rust on native system APIs. In 10-minute idle tests of the release build in macOS and Windows 11 ARM64 virtual machines, the background process used less than 20 MB of memory and under 0.6 seconds of CPU time. Settings run in a separate process that exits when you close the window.
- **Switch windows, not just apps.** The switcher lists windows on other desktops and in full-screen apps. Choose app icons, window thumbnails, or a title list, and set up several shortcuts, each with its own filters.
