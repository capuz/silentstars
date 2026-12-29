---
repo: "anomalyco/switchblade"
name: "switchblade"
description: "A native keyboard launcher for macOS and Linux, written in Blood."
readmeQualityOk: true
url: "https://github.com/anomalyco/switchblade"
homepage: "https://anoma.ly/switchblade/"
language: "C"
languages: ["C", "Objective-C"]
languagePcts: [51, 30]
topics: ["clipboard-manager", "desktop-search", "launcher", "linux", "macos", "webassembly"]
stars: 28
forks: 0
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 1
createdAt: "2026-12-28T21:47:40Z"
lastCommitAt: "2026-12-29T05:35:50Z"
lastReleaseAt: "2026-12-28T22:32:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 14
maintainers: ["kitlangton"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ce25a0f0fbad71718358ecafa19a9a5d843a2a1b12eb50d38d363043fb9727f/anomalyco/switchblade"
---

# Switchblade

A small, sharp launcher for macOS and Linux, written in [Blood](https://github.com/anomalyco/blood). Press a key to open apps, find files, search your clipboard and get quick answers.

[Try it in your browser](https://anoma.ly/switchblade/), no install needed.

## Download

| Platform | |
| --- | --- |
| **macOS 15+**, Apple Silicon | [Disk image](https://anoma.ly/release/switchblade/desktop/stable/macos-arm64-dmg) · [Zip](https://anoma.ly/release/switchblade/desktop/stable/macos-arm64) |
| **Linux x64**, Wayland or X11 | [AppImage](https://anoma.ly/release/switchblade/desktop/stable/linux-x64-appimage) · [DEB](https://anoma.ly/release/switchblade/desktop/stable/linux-x64-deb) · [RPM](https://anoma.ly/release/switchblade/desktop/stable/linux-x64-rpm) · [Executable](https://anoma.ly/release/switchblade/desktop/stable/linux-x64) |

The Mac app is signed and notarized, and updates itself.

Linux needs glibc 2.38 or newer (`getconf GNU_LIBC_VERSION`). Make the AppImage or executable runnable with `chmod +x`, start `switchblade --background`, then bind a shortcut to `switchblade` in your compositor.

On Windows 11, [build from source](#build).
