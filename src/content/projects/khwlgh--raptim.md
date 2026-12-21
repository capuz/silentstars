---
repo: "KHWLGH/Raptim"
name: "Raptim"
description: "Lightweight Windows local quick launcher — Rust + CPUI 0.4 + SQLite WAL"
originalDescription: "轻量级 Windows 本地快速启动器 —— Rust + CPUI 0.4 + SQLite WAL"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KHWLGH/Raptim"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["app-launcher", "cpui", "desktop-app", "fluent-design", "launcher", "pinyin", "portable", "rust", "sqlite", "windows"]
stars: 62
forks: 7
openIssues: 2
closedIssues: 13
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-26T14:53:15Z"
lastCommitAt: "2026-12-21T14:41:43Z"
lastReleaseAt: "2026-12-14T09:02:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 40
maintainers: ["KHWLGH", "iamnewaplayer"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdc82e740ef9274fddd51aec585175bc3f2773591c6e17b9eac9089f0d470e35/KHWLGH/Raptim"
---

## Project Overview

Raptim lets you centrally manage frequently used programs, files, folders, URLs, and system applications, and can also add 42 Windows system functions and custom key combinations as items. The window can dock to the screen edge or corners and auto-hide. Press the hotkey or hover over the dock spot to bring it out, then type a name or pinyin to open the target.

Each system function has its own built-in icon. You can customize the icon for an individual item or restore the default. When setting a shortcut item, select `Win` and then type `D` to set `Win+D`, without actually pressing the system key combination. Selecting only `Win` and leaving the main key empty opens the Start menu.

The program is natively built with **Rust**, the vendored **CPUI 0.4.0 (pure CPU software rendering)** included in the repository, and built-in **SQLite**. It does not depend on WebView or external runtime libraries, and it does not perform background full-disk scans. Configuration, groups, and icons are stored locally. Network access occurs when adding or refreshing URL icons and when manually checking for updates.
