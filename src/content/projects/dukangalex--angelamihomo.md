---
repo: "dukangalex/AngelaMihomo"
name: "AngelaMihomo"
description: "Xihe · Angela Mihomo — a Mihomo client in the 星辰大海 (Stars & Sea) theme family: true chained proxying, system-explicit rules, local-first privacy (GPL-3.0)"
originalDescription: "羲和 · Angela Mihomo — a Mihomo client in the 星辰大海 (Stars & Sea) themes: true chained proxying, system-explicit rules, local-first privacy (GPL-3.0)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/dukangalex/AngelaMihomo"
homepage: "https://t.me/AngelaNexus"
language: "Dart"
languages: ["Dart", "Go"]
languagePcts: [57, 36]
topics: ["android", "clash-meta", "linux", "macos", "mihomo", "proxy", "vpn-client", "windows"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 23
recentReleases: 10
createdAt: "2026-09-28T04:27:53Z"
lastCommitAt: "2026-12-11T19:53:45Z"
lastReleaseAt: "2026-10-29T10:51:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 48
maintainers: ["dukangalex"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1391790677/7a7ccd33-bb05-4a47-8db2-e7790ac1a50b"
---

A cross-platform proxy client built on the Mihomo core, covering Android, Windows, macOS, and Linux. Import a subscription and it's ready to use.<br/>
  Chinese alias “羲和” (Xihe). Design language: the “星辰大海” (Stars & Sea) theme family. Default theme: Sagittarius · Indigo Night Arrow.

  

## Features

- **Same release on all four platforms**: Android, Windows, macOS, and Linux share one version, one feature set, and release together. The core baseline is aligned with the official Mihomo release.
- **Chained proxying**: The entry hop can optionally use a policy group. The generated chained landing group lists all landing points, which can be selected manually or auto-selected by speed. If the entry fails, the whole chain disconnects and does not fall back to a direct connection that bypasses the entry.
- **No direct connections once selected**: In rule mode, Chinese traffic connects directly and non-Chinese traffic goes through the proxy. This is enforced by rules injected by the app, so subscription rules cannot override them. Explicit rules such as WebRTC blocking, direct connections to Chinese public DNS, and ad blocking take effect in rule, global, and direct modes.
