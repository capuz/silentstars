---
repo: "feiyuggg/antigravity-account-manager"
name: "antigravity-account-manager"
description: "macOS Electron account manager for Google Antigravity using environment isolation and exclusive agy acp authentication"
originalDescription: "macOS Electron account manager for Google Antigravity using environment isolation and exclusive agy acp authentication"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/feiyuggg/antigravity-account-manager"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["antigravity", "developer-tools", "electron", "macos", "typescript"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-27T03:48:50Z"
lastCommitAt: "2026-11-30T12:41:02Z"
lastReleaseAt: "2026-11-30T12:39:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 29
maintainers: ["feiyuggg"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0f13bcb1aae97103c4cfa079d7b25697aabd22bd0561a29c7e5dfe432981769/feiyuggg/antigravity-account-manager"
---

# Antigravity Account Manager

A **cross-platform multi-account switching tool** built for Google Antigravity that lets you switch accounts without logging in again (supports **macOS Apple Silicon**, **Windows x64**, and **Linux x64 / arm64**). It isolates each account's runtime environment directory (on macOS, this includes `HOME` / `CFFIXED_USER_HOME` and a separate Keychain; on Windows, separate `USERPROFILE` / `APPDATA` / `LOCALAPPDATA`; on Linux, separate `HOME` / `XDG_*`). Combined with the official `agy acp` authentication flow, you can switch accounts with one click and restart Antigravity at any time **without repeated logins**, while keeping your chat history, projects, and extension plugins intact.

> **Download the latest version directly**: go to the [GitHub Releases latest version page (v1.1.0)](https://github.com/feiyuggg/antigravity-account-manager/releases/latest) or see the [all-platform download links](#1-下载安装macos--windows--linux) below.

---

## Interface Preview

| Account overview & environment variable isolation | One-click browser ACP authentication & automatic email detection |
| :---: | :---: |
|  |  |
