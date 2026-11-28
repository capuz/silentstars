---
repo: "Topher121/AddonForge"
name: "AddonForge"
description: "Small, private, open-source addon manager for WoW: Forever. No ads, no accounts, no telemetry. Installs from GitHub, CurseForge, WoWInterface and TukUI."
readmeQualityOk: true
url: "https://github.com/Topher121/AddonForge"
homepage: "https://github.com/Topher121/AddonForge/releases/latest"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [64, 25]
topics: ["addon-manager", "addons", "rust", "tauri", "windows", "world-of-warcraft", "wow", "wow-forever"]
stars: 12
forks: 6
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-09-22T11:45:47Z"
lastCommitAt: "2026-11-28T12:09:09Z"
lastReleaseAt: "2026-11-23T23:37:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["sathran", "Topher121"]
openGraphImageUrl: "https://opengraph.githubassets.com/db18fadf4f444e54b34a6110b0ce482c26f87d9625d495e01e6be8af9de16517/Topher121/AddonForge"
---

# AddonForge

A small, fast addon manager for **World of Warcraft: Forever**.

Website: **[topher121.github.io/AddonForge](https://topher121.github.io/AddonForge/)**, with the full addon list and starter packs.

**[Download the latest release](https://github.com/Topher121/AddonForge/releases/latest)** for Windows 10/11. Two flavours, same app:

- `AddonForge-Setup-…exe`: installs to your user folder with a Start menu shortcut and an uninstaller. No admin rights needed.
- `AddonForge-v…exe`: portable, run it from anywhere, nothing installed.

Either one updates itself when a new build is out. The Windows files are not code-signed yet, so SmartScreen may show an unknown-publisher warning. A Defender malware detection is a separate issue: if Defender blocks a file, report the build number and detection name; do not disable antivirus or add an exclusion. If AddonForge disappears after an update, the previous version is kept for one more launch (installed copy: `addonforge.exe.old` in `%LOCALAPPDATA%\AddonForge`; portable: the old file next to it), or reinstall from the releases page. Your addons and settings are not affected.
