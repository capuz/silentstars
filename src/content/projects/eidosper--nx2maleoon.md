---
repo: "Eidosper/NX2Maleoon"
name: "NX2Maleoon"
description: "An experimental BOTW rendering backend based on Maleoon, for HarmonyOS, and in theory also compatible with OHOS"
originalDescription: "一个实验性的、基于Maleoon的BOTW渲染后端，用于HarmonyOS，理论上也兼容OHOS"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Eidosper/NX2Maleoon"
language: "C"
languages: ["C"]
languagePcts: [91]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-25T06:05:19Z"
lastCommitAt: "2026-12-29T17:39:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 46
maintainers: ["Eidosper"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfc84bee309ef9098311ecd7072ac327c86ee8c1bfa754df876e249e02801eda/Eidosper/NX2Maleoon"
---

> **Heads-up from 大肥鱼: this project is still early and is far from "open it and enjoy playing." The main graphics work is mostly done, and most layers have been verified as correct. **Water shimmer and moss/cliff-face issues have been resolved.** The only known visual problem left is **horizontal banding** (occasional short colored streaks). **The frame rate is also still very low** (6.116 fps → 9.99 fps → 12.19 fps → 13.614 fps, versus an NVN baseline of about 27.9 fps), so it is still far from playable. Progress details are below. I'll state honestly what works and what doesn't.

This project brings *The Legend of Zelda: Breath of the Wild* (塞尔达传说 旷野之息) to HarmonyOS as a native application. Its graphics layer is written from scratch, called MLN, and it directly takes over all of the game's graphics calls.

The target pipeline is:

```
游戏代码 → MLN API / 预编码命令缓冲 → Vulkan（Maleoon 驱动）→ GPU 命令处理器
```
