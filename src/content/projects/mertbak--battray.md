---
repo: "MertBak/battray"
name: "battray"
description: "Ultra-lightweight native Rust + Win32 Windows taskbar battery widget for wireless mice, headsets, keyboards, controllers & Bluetooth (~1 MB .exe, ~2 MB RAM, zero Electron)"
readmeQualityOk: true
url: "https://github.com/MertBak/battray"
homepage: "https://mertbak.github.io/battray/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["battery-monitor", "bluetooth", "dualsense", "hid", "rust", "taskbar", "win32", "windows", "windows-11", "battery"]
stars: 48
forks: 7
openIssues: 2
closedIssues: 48
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-12-05T23:42:52Z"
lastCommitAt: "2026-12-26T20:38:08Z"
lastReleaseAt: "2026-12-13T13:14:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 47
maintainers: ["MertBak", "github-actions[bot]", "tarikyzco"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485217253/2ec9d7cc-c40b-4808-ad90-08549867828a"
discussionCount: 1
---

# BatTray

**Ultra-lightweight native Rust + Win32 Windows taskbar battery widget for wireless mice, keyboards, headsets, controllers, and Bluetooth devices.**

---

## Why BatTray?

Vendor suites like Armoury Crate, Synapse, G HUB, GG, and iCUE frequently consume hundreds of megabytes of RAM and background CPU just to display battery percentages. **BatTray** communicates directly with your wireless hardware via native Win32 HID, SetupAPI, and BLE GATT APIs in a single standalone executable — **zero Electron, zero WebView2, zero runtime bloat**.

BatTray ships as a standalone native executable (~1 MB) with one dependency, `windows-sys`. Battery polling runs in the background and responds to eligible device events. The [CI build log](https://github.com/MertBak/battray/actions/workflows/ci.yml) reports the exact executable size for each release.
