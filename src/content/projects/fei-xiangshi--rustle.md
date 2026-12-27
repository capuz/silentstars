---
repo: "Fei-xiangShi/Rustle"
name: "Rustle"
description: "Cross-platform music player with Apple Music-style lyrics, GPU-accelerated rendering, built in Rust"
readmeQualityOk: true
url: "https://github.com/Fei-xiangShi/Rustle"
homepage: "https://rustle.fxs.life"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["iced", "music", "netease", "netease-cloud-music", "netease-music", "rust", "wayland"]
stars: 47
forks: 6
openIssues: 1
closedIssues: 13
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-12-10T10:55:29Z"
lastCommitAt: "2026-12-27T12:46:38Z"
lastReleaseAt: "2026-04-10T10:34:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 53
maintainers: ["Fei-xiangShi"]
openGraphImageUrl: "https://opengraph.githubassets.com/50d3a67a4088b974a76ef2e6dca7cda3368bf30652082afd78da65e1bb9e383f/Fei-xiangShi/Rustle"
---

A native Rust player for your local library and NetEase Cloud Music.

## Native performance

| Metric     |            Rustle | Electron players |
| :--------- | ----------------: | ---------------: |
| Startup    |   **10 ms** |           2–5 s |
| Memory     | **~250 MB** |          500 MB+ |
| Disk space |  **~15 MB** |          150 MB+ |
| CPU        |   **<0.5%** |            3–5% |

Rustle follows your system theme by default. You can also choose Light or Dark in Settings. Control playback with media keys, the Windows system tray, the macOS menu bar and Control Center, or Linux’s tray and MPRIS2 controls.

## Install

Download the package for your system from [Releases](https://github.com/Fei-xiangShi/Rustle/releases/latest).

| Platform | Architecture           | Package              |
| :------- | :--------------------- | :------------------- |
| Windows  | x86_64                 | `.msi` · `.exe` |
| macOS    | Intel · Apple Silicon | `.dmg`             |
| Linux    | x86_64                 | `.AppImage`        |

**Windows · WinGet**

```powershell
winget install FeiXiangShi.Rustle
```

**Arch Linux · AUR**

```bash
yay -S rustle-bin
```

```Shell
yay -S rustle
```
