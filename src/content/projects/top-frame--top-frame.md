---
repo: "top-frame/top-frame"
name: "top-frame"
description: "Free open-source macOS menu bar app: hide menu bar icons, monitor CPU, GPU, RAM, battery and temperatures, ping, DNS and VPN, keep Mac awake. Bartender, iStat Menus and Stats alternative. Rust + Tauri, ~20 MB, no account, no telemetry. Windows/Linux preview."
readmeQualityOk: true
url: "https://github.com/top-frame/top-frame"
homepage: "https://top-frame.github.io/top-frame/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [60, 20]
topics: ["macos", "menu-bar", "network-monitor", "rust", "system-monitor", "tauri", "apple-silicon", "bartender-alternative", "battery", "istat-menus-alternative"]
stars: 14
forks: 4
openIssues: 20
closedIssues: 472
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-11-28T23:21:07Z"
lastCommitAt: "2026-12-22T20:13:05Z"
lastReleaseAt: "2026-12-02T02:08:17Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 62
maintainers: ["OLLAMA123", "Sollama123", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/68070076a107aea44a4ae25e63f08bfaf0c70a60b7bff96ac01156990c6e2939/top-frame/top-frame"
discussionCount: 1
---

Hide the icons you never use, watch your Mac and your network, and keep it awake when it matters.

Top Frame does the everyday jobs of four menu bar apps: hiding icons, showing system and network readings, keeping the
Mac awake, and looking after the battery. It has no account, no telemetry and no price.

**Two versions.** The download is the stable **2.9**. **5.0** is in [beta](https://github.com/top-frame/top-frame/releases)
and adds weather, meetings, automation rules and 34 plugins. What needs 5.0 is marked below.

## Install

**With [Homebrew](https://brew.sh)** (recommended, no security warning):

```bash
brew tap top-frame/top-frame https://github.com/top-frame/top-frame
brew install --cask top-frame/top-frame/top-frame
```

**With one command.** It downloads the latest release, checks its SHA-256 and puts it in Applications:

```bash
curl -fsSL https://raw.githubusercontent.com/top-frame/top-frame/main/scripts/install.sh | bash
```
