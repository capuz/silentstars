---
repo: "madonchik123/SteamInRust"
name: "SteamInRust"
description: "The Steam desktop client, rewritten in Rust. One native process, no embedded browser: store, library, downloads, friends, chat, Market, Steam Cloud and an overlay."
readmeQualityOk: true
url: "https://github.com/madonchik123/SteamInRust"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["depot-downloader", "desktop-app", "egui", "game-launcher", "gaming", "gui", "launcher", "native", "reimplementation", "rust"]
stars: 189
forks: 35
openIssues: 6
closedIssues: 36
watchers: 7
contributors: 8
recentReleases: 10
createdAt: "2026-11-07T21:56:37Z"
lastCommitAt: "2026-12-20T14:53:59Z"
lastReleaseAt: "2026-11-16T22:44:15Z"
status: "newborn"
tags: ["funded", "release_machine"]
healthScore: 96
undervaluedScore: 33
maintainers: ["madonchik123", "zswxp59", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9615b7c542301fff4938812041d771e5af27e816c8533eceb5257a463c833fc4/madonchik123/SteamInRust"
fundingLinks: ["CUSTOM:https://boosty.to/32tq"]
discussionCount: 1
---

# SteamInRust

A native, unofficial Steam desktop client written in Rust with [egui](https://github.com/emilk/egui). No Chromium, no `steamwebhelper.exe` swarm—one GPU-rendered process that talks directly to Steam's servers.

- **Single process, low footprint** — ~104 MB idle private memory in v0.21.0 vs ~1 GB for Steam, ~2.5 s cold start.
- **Full desktop client** — Store, Library, Downloads, Cloud saves, Friends & Chat, Groups, Inventory, Market, Community, Profiles, Screenshots, Broadcasts, and Support.
- **Native Shift+Tab overlay** — Drawn directly inside D3D11/D3D12 games on Windows; floating window overlay on macOS and other renderers.
- **Big Picture mode** — Controller-driven TV UI with right-stick & drag scrolling, Guide/Xbox mouse chords, power menu, and screensaver.
- **Idle farming** — Accumulate playtime on multiple games without launching them, with stop-after timers and pause-on-launch.
- **Windows & macOS** — Native universal macOS builds (Apple Silicon & Intel) with Steam Play support (CrossOver / Wine + DXVK).
- **Anti-cheat safe** — Games using VAC, EAC, or BattlEye launch through the official Steam client.
