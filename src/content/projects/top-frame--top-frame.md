---
repo: "top-frame/top-frame"
name: "top-frame"
description: "Free open-source macOS menu bar app: hide menu bar icons, monitor CPU, GPU, RAM, battery and temperatures, ping, DNS and VPN, keep Mac awake. Bartender, iStat Menus and Stats alternative. Rust + Tauri, ~20 MB, no account, no telemetry. Windows/Linux preview."
readmeQualityOk: true
url: "https://github.com/top-frame/top-frame"
homepage: "https://top-frame.github.io/top-frame/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [63, 20]
topics: ["macos", "menu-bar", "network-monitor", "rust", "system-monitor", "tauri", "apple-silicon", "bartender-alternative", "battery", "istat-menus-alternative"]
stars: 11
forks: 0
openIssues: 3
closedIssues: 129
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-28T23:21:07Z"
lastCommitAt: "2026-12-15T23:38:14Z"
lastReleaseAt: "2026-12-02T02:08:17Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["Sollama123", "OLLAMA123", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/62c9b0ee1a5cac27d8be27509ddd8ea23ac7cb70b78f22036c800602eca89cd4/top-frame/top-frame"
discussionCount: 0
---

Hide menu bar icons, watch every stat, and see your network — free, open source, and about 19–22 MB idle.

**Top Frame is a free, open-source menu bar app for Mac.** It hides menu bar icons (macOS 27; a free [Bartender alternative](https://github.com/top-frame/top-frame/blob/HEAD/docs/COMPARISON.md)), works as a system monitor (an iStat Menus and Stats alternative) and shows CPU, GPU, memory, disk, network, Wi-Fi, battery and temperatures in the menu bar, pings your hosts, measures DNS and packet loss, keeps your Mac awake, caps battery charge and can act when you close the lid. No account, no telemetry, no subscription. [Website](https://top-frame.github.io/top-frame/) · [Install](#install) · [FAQ](#faq)

The install is one command — [Homebrew](https://brew.sh) is the recommended, default path and clears the quarantine so you never see a “Top Frame is damaged” dialog:

```bash
brew tap top-frame/top-frame https://github.com/top-frame/top-frame
brew trust top-frame/top-frame          # once; Homebrew 7 requires it for a third-party tap
brew install --cask top-frame/top-frame/top-frame
```
