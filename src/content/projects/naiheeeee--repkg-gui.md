---
repo: "NaiHeeeee/repkg-gui"
name: "repkg-gui"
description: "A GUI program based on RePKG for extracting Wallpaper Engine scene wallpapers"
originalDescription: "基于RePKG的GUI程序，用于提取wallpaper engine的场景壁纸"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/NaiHeeeee/repkg-gui"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [41, 35]
topics: ["tex-decompiler"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-12T17:04:20Z"
lastCommitAt: "2026-12-20T09:20:45Z"
lastReleaseAt: "2025-08-18T08:34:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 61
maintainers: ["NaiHeeeee"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f173e02a0fc8684e44a36124768c7345e4db4eef0d1d3c05a5ff02fa4494f04/NaiHeeeee/repkg-gui"
---

## Core Highlights

- **Built-in pure Rust engine, ready out of the box**: Statically links the in-house `repkg-core` to unpack `.pkg` / `.mpkg` files, decompress LZ4, and transcode `.tex` files (output PNG / GIF / MP4), without configuring an external `RePKG.exe` or any extra runtime.
- **Real-time progress and safe cancellation**: The Windows version provides a real-time progress floating card, taskbar integration, and cancellation with rollback. The Android version routes import tasks from all entry points through a foreground import service. Both extraction and import offer a cancellable floating progress capsule and **Android 16 native Live Updates** notifications (Dynamic Island), so progress remains visible after switching to the background.
- **Efficient workflow for real wallpaper libraries**: Supports scanning multiple Steam Workshop folders and local `myprojects` projects, cross-directory SHA-256 fingerprint deduplication on Android, "unpacked" status tracking on both platforms with direct access to the output directory, and one-click import into the Wallpaper Engine editor on desktop.
