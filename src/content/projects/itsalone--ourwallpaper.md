---
repo: "itsALONE/OurWallpaper"
name: "OurWallpaper"
description: "Free ~17.6 MB open-source 4K & 3D live wallpaper engine & native GPU desktop clock for Windows 10/11 in pure Rust (0% GPU in games, no Electron)"
readmeQualityOk: true
url: "https://github.com/itsALONE/OurWallpaper"
homepage: "https://itsalone.github.io/OurWallpaper/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["4k-wallpaper", "live-wallpaper", "open-source", "rust", "wallpaper-engine", "wgpu", "windows", "windows-11", "4k", "portable"]
stars: 40
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-15T09:45:09Z"
lastCommitAt: "2026-12-21T14:43:37Z"
lastReleaseAt: "2026-12-15T19:03:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 31
maintainers: ["itsALONE"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1497570696/5f90028c-af95-48f0-a79a-5b23a3de6541"
---

---

## New in v1.2.8

- **Studio compatibility.** Studio follows your GPU preference, tries other adapters when device creation fails, skips invalid system fonts and fits the primary display’s work area at startup.
- **Startup recovery.** The daemon checks for a first frame, records child exits and detects stalled launches. Studio retries failed IPC workers and records startup errors and panic backtraces in ourwallpaper.log.
- **Update recovery.** If the new executable cannot start, the updater checks the restored executable against its own pre-update SHA-256 before restarting it.

The local Windows x64 executable is **18,083,840 bytes**. Verification passed **259 unit tests** and **2 interactive GPU tests** on two displays.

## Quick Start

1. Download **`ourwallpaper.exe`** (or **`OurWallpaper-v1.2.8-win-x64.zip`**) from the [Latest Release](https://github.com/itsALONE/OurWallpaper/releases/latest).
2. Double-click **`ourwallpaper.exe`** — no installer or bundled browser required. Click the system tray icon (or re-launch `ourwallpaper.exe`) anytime to open the Control Panel.
