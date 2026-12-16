---
repo: "ayasa520/genshin-resolution"
name: "genshin-resolution"
description: "原神 Resolution Assistant: adjust 3D render resolution and Backbuffer output resolution, Material Design 3 interface, supports international/official/Bilibili server 7.2.0."
originalDescription: "原神分辨率助手：调整 3D 渲染分辨率与 Backbuffer 输出分辨率，Material Design 3 界面，支持国际服/官服/B服 7.2.0。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ayasa520/genshin-resolution"
language: "Java"
languages: ["Java", "C++"]
languagePcts: [67, 29]
stars: 24
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-05T09:02:55Z"
lastCommitAt: "2026-12-16T16:44:22Z"
lastReleaseAt: "2026-12-16T16:45:09Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 68
undervaluedScore: 14
maintainers: ["ayasa520"]
openGraphImageUrl: "https://opengraph.githubassets.com/78e788b41ae40e005caa492509ee701bce14983647eeb5a9118c8ac171803744/ayasa520/genshin-resolution"
---

# 原神 Resolution Assistant

On Android, separately adjust the **3D render resolution** and the **output resolution (Backbuffer)** of 《原神》, and optionally add an independent **120 FPS option** for the game. Currently only adapted for **7.3.0 ARM64** of the international, official, and Bilibili servers. The assistant requires Android 11 or higher.

The 3D render resolution determines the target pixel count of the highest render-precision tier. The Backbuffer determines the frame size the game hands to the system for display. When only the former is raised, the actual image is still limited by the output cap. If both are set to the screen's native size, the game may also first draw the main scene at a lower resolution and then upscale it to the target size. The “Frame Output” (画面输出) at the top of the assistant shows the output size.
