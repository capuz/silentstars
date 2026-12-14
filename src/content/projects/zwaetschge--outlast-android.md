---
repo: "zwaetschge/outlast-android"
name: "outlast-android"
description: "Clean-room Android (arm64-v8a) Lazy JIT compatibility port of Outlast (UE3 Linux x86-64, Cranelift ARM64 JIT, OpenGL ES 3.2) — bring your own copy, no game files included"
readmeQualityOk: true
url: "https://github.com/zwaetschge/outlast-android"
language: "C"
languages: ["C"]
languagePcts: [78]
stars: 19
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-04T18:09:24Z"
lastCommitAt: "2026-12-14T19:52:48Z"
lastReleaseAt: "2026-12-14T19:52:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 12
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/5188e737772e0d89dafe498e1ada1ff4be89a685d99ef24518852a4893bbe7f6/zwaetschge/outlast-android"
---

# Outlast for Android (Clean-Room ARM64 Dual-Mode: Lazy JIT + Self-Build AOT)

*[Deutsche Version (README.de.md)](https://github.com/zwaetschge/outlast-android/blob/HEAD/README.de.md)*

Clean-room Android ARM64 (`arm64-v8a`) runtime and launcher for the Linux x86-64 edition of **Outlast** (`OLGame.x86_64`, Unreal Engine 3).

> **Bring Your Own Game (BYOG):** This repository and the prebuilt Lazy-JIT APK contain **zero copyrighted game files, binaries, shaders, or assets**. You must supply your own legal Linux copy of Outlast (`Binaries/Linux/OLGame.x86_64`, `Engine/`, `OLGame/`) via the built-in Storage Access Framework (SAF) importer.

## Dual-Mode Execution (Lazy JIT + Self-Build AOT)

This port supports **both** execution modes from the same codebase:
