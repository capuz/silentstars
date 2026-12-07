---
repo: "perpetus/krypton-windows"
name: "krypton-windows"
description: "Download Krypton for Windows: a Chromium-based browser with workspaces, vertical tabs, and a native interface. Official installers, releases, and signed updates."
readmeQualityOk: true
url: "https://github.com/perpetus/krypton-windows"
homepage: "https://krypton.run"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["arc-browser-alternative", "auto-update", "browser", "chromium", "downloads", "helium-browser", "krypton", "offline-installer", "web-browser", "web-installer"]
stars: 8
forks: 0
openIssues: 5
closedIssues: 14
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-31T06:51:22Z"
lastCommitAt: "2026-12-07T12:28:36Z"
lastReleaseAt: "2026-12-03T15:04:04Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 36
maintainers: ["perpetus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1440592284/87d2be5e-ec57-4e61-90f1-56364ccec5b4"
---

·
  ·
  ·

This is the official home of Krypton's Windows installers, signed updates and
release notes. Krypton keeps every tab in a sidebar, opens pages side by side
and blocks ads before they load.

## Install Krypton

1. Open the [latest release](https://github.com/perpetus/krypton-windows/releases/latest).
2. Download one installer:
   - **`KryptonSetup-<version>-web-x64.exe`**: a small download that fetches
     the browser during setup.
   - **`KryptonSetup-<version>-offline-x64.exe`**: the complete package, for
     installing without a connection.
3. Close any open Krypton windows, run setup and follow the steps.

**Krypton 0.22.6.3** uses engine version 158.0.8127.107. Both
installers include the native interface and the Microsoft runtimes Krypton
needs. The `.7z`, `.delta` and `.json` files are for the automatic updater, so
you don't need to download them.

## System requirements

| | Requirement |
| --- | --- |
| Windows | Windows 10 version 1903 or later, or Windows 11 |
| Architecture | 64-bit Intel or AMD (x64) |
| Processor | AVX2 support (x86-64-v3) |

Setup checks your PC and explains any missing requirement. ARM64 and 32-bit
Windows aren't supported yet.
