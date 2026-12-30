---
repo: "Pity0125/Stillfeather"
name: "Stillfeather"
description: "A lightweight, native Windows file manager built with Rust. Calm, minimal, and efficient.｜Rust 打造的輕量級原生 Windows 檔案管理器，簡約、寧靜、高效。"
readmeQualityOk: true
url: "https://github.com/Pity0125/Stillfeather"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["dual-pane", "file-explorer", "file-manager", "lightweight", "open-source", "rust", "win32", "windows", "windows-11", "windows-explorer"]
stars: 90
forks: 1
openIssues: 11
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-22T15:32:39Z"
lastCommitAt: "2026-12-30T11:09:21Z"
lastReleaseAt: "2026-12-29T16:34:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 69
undervaluedScore: 26
maintainers: ["Pity0125"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467702711/efda1aa8-a460-4b3c-9ab6-7fd82a0ff3ff"
---

> **Warning**
>
> **If you use Kaspersky, do not install Stillfeather.** Kaspersky may wrongly flag the installer as a trojan, and the app can then stop responding and be impossible to close.

## Contents

## 01　Take over File Explorer

**Set as default file manager** is ticked by default in the installer. While it's on:

- **Win+E** opens Stillfeather
- Double-clicking a folder or drive on the desktop, or in other programs, opens it here too
- "Show in folder" in your browser and "Open containing folder" in other programs open it with the file selected
- If it's already open, you get a new tab (or the tab that already shows that folder), not a pile of windows
- Folders and drives get **Open with Stillfeather** in their right-click menu

To go back to File Explorer, untick it in Settings and it takes effect right away; uninstalling restores it too. If you later switch to another file manager, Stillfeather won't take over again.

### Open and Save dialogs too (optional)

Tick **Use Stillfeather for other programs' Open and Save dialogs** as well (off by default), and uploading files on the web, **Open**, **Save As** and choosing a folder use a compact Stillfeather window:
