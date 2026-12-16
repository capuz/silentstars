---
repo: "ATIpiu/PiuLink-Community"
name: "PiuLink-Community"
description: "PiuLink is a cross-platform, pure Rust remote desktop and game streaming tool, supporting Windows, macOS, iOS, Android, and Linux."
originalDescription: "PiuLink 跨平台纯 Rust 远程桌面与游戏串流，支持 Windows、macOS、iOS、Android 与 Linux。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ATIpiu/PiuLink-Community"
homepage: "https://blog.atipiu.org/piulink/"
language: "Rust"
languages: ["Rust"]
languagePcts: [51]
stars: 372
forks: 37
openIssues: 5
closedIssues: 17
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T14:53:43Z"
lastCommitAt: "2026-12-16T09:10:38Z"
lastReleaseAt: "2026-11-27T02:45:09Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 95
undervaluedScore: 30
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2089d0a375621b7c0ef3ab52168473c86c000cd61d73663bfbcbdfb39998f276/ATIpiu/PiuLink-Community"
---

# PiuLink

PiuLink lets you connect to your own computer from your phone, tablet, TV, or another PC, remotely use the desktop and apps, and play games with a gamepad. Resolution, aspect ratio, and frame rate depend on the display, codec hardware, and network conditions.

[Watch short film (1:03)](https://blog.atipiu.org/piulink/#film) · [Go to official website to download](https://blog.atipiu.org/piulink/#downloads)

## Unified Pure Rust Architecture Across All Platforms

The `main` branch of this repository is the **unified pure Rust mainline for all platforms**: Windows, macOS, Linux, Android, and iOS share the same `piulink-stream-host`, `piulink-client-engine`, `piulink-host-core`, and `piulink-tunnel` core, with zero .NET / Qt / legacy C++ patch dependencies. Installation entry points on every platform have been consolidated into a **single all-in-one app package** (no longer separate client and Host apps).
