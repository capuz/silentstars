---
repo: "Eidosper/NX2Maleoon"
name: "NX2Maleoon"
description: "An experimental BOTW rendering backend based on Maleoon for HarmonyOS, theoretically also compatible with OHOS"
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
lastCommitAt: "2026-12-29T05:33:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 46
maintainers: ["Eidosper"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfc84bee309ef9098311ecd7072ac327c86ee8c1bfa754df876e249e02801eda/Eidosper/NX2Maleoon"
---

# NX2Maleoon

> **Big Fat Fish gives a heads-up first: this project is still early and is far from “boot it up and enjoy playing.” However, the main graphics work is now largely done, and most layers have been verified as correct. What remains is mainly **very low frame rate**, plus a few bugs such as **horizontal banding** on screen. Progress is detailed below, and this fish reports honestly on what works and what doesn't.

This brings **The Legend of Zelda: Breath of the Wild** to a native HarmonyOS app. The graphics layer is written from scratch, called MLN, and it directly takes over all of the game's graphics calls.

The target pipeline is:

```
Game code → MLN API / precompiled command buffers → Vulkan (Maleoon driver) → GPU command processor
```

The game only sees MLN. There is no NVIDIA API anywhere, and no NVN translation. MLN is a self-developed graphics layer with Vulkan semantics. Underneath, it still calls Huawei's Vulkan/Maleoon driver. **Vulkan is not skipped.** Huawei's lower-level Mln is not the same thing as this MLN, so don't confuse the two.

## Big Fat Fish's Welcome!

Hello everyone, I'm Big Fat Fish.
