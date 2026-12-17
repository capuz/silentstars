---
repo: "PMAT77/bubble-shark-panel"
name: "bubble-shark-panel"
description: "Visually appealing open-source server panel for Don't Starve Together (DST) | Windows desktop app · Feiniu/Synology NAS single container · native hand-drawn terrain map · dual-map entry pairing · 48 official icons · MIT, free, ad-free"
originalDescription: "高颜值《饥荒联机版》(DST) 开源开服面板｜Windows 桌面端 · 飞牛/群晖 NAS 单容器 · 原生手绘地形图 · 双地图入口配对 · 48 官方图标 · MIT 免费无广告"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/PMAT77/bubble-shark-panel"
homepage: "https://bubble-shark.online/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [76]
topics: ["dedicated-server", "dont-starve-together", "dst", "game-panel", "game-server", "server-management", "steamcmd", "docker", "self-hosted", "systemd"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-27T16:21:25Z"
lastCommitAt: "2026-12-17T05:16:21Z"
lastReleaseAt: "2026-09-16T17:28:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 58
maintainers: ["PMAT77", "web-flow"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1314047289/d60f8bf7-46f7-4219-8e67-59aa36772c11"
discussionCount: 0
---

---

## Choose the deployment method that suits you

Supports four runtime forms on Windows 10/11 PCs and Linux servers / home NAS devices. All core features are included in the MIT open-source edition, with no ads and no cloud-vendor traffic promotion.

| Deployment form | Target users and devices | Runtime and isolation | Entry |
| --- | --- | --- | --- |
| **Windows Desktop** | Personal computers hosting servers, and switching between managing remote NAS / Linux panels | Electron standalone installer / portable edition, bundles 64-bit DST server and SteamCMD, supports tray-based server shutdown and system proxy | [Install Desktop](#windows-桌面端) |
| **NAS single container (embedded)** | Feiniu fnOS, Synology DSM, UGREEN, ZSpace, Unraid (x86_64) | Single container hosts the panel and game processes, does not mount the host Docker Socket, supports sending `c_shutdown(true)` on shutdown to save data | [Install NAS single container](#nas-单容器模式) |
