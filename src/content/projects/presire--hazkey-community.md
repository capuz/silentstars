---
repo: "presire/hazkey-community"
name: "hazkey-community"
description: "A custom extension of the Japanese input method for fcitx5 and IBus, powered by the azooKey engine."
originalDescription: "A custom extension of the Japanese input method for fcitx5 and IBus, powered by the azooKey engine."
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/presire/hazkey-community"
language: "Swift"
languages: ["Swift", "C++"]
languagePcts: [53, 41]
stars: 16
forks: 2
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-07-16T20:38:43Z"
lastCommitAt: "2026-12-07T10:36:27Z"
lastReleaseAt: "2026-08-17T22:22:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 33
maintainers: ["presire"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6b93e8b392bbe1d9a7636380942e272def06b4a349f88b636e427865c5b2c83/presire/hazkey-community"
---

Hazkey Community is a Japanese input method that runs on [Fcitx 5](https://fcitx-im.org/) and [IBus](https://github.com/ibus/ibus), the input method frameworks for Linux desktop environments.  
It uses a [customized version](https://github.com/presire/AzooKeyKanaKanjiConverter) (hazkey branch) of [AzooKeyKanaKanjiConverter](https://github.com/azooKey/AzooKeyKanaKanjiConverter) as its conversion engine,  
and optionally supports neural conversion (Zenzai, with llama.cpp backend, Vulkan GPU / CPU support).  

In addition to the standard zenz series, Hazkey Community supports the Qwen3-based **jinen-v2** model and the RWKV-7-based **Nagamochi** model (experimental).  

It includes the Fcitx 5 frontend (fcitx5-hazkey-community) and the IBus frontend (ibus-hazkey-community).  

> **Tip**
>
> Building the IBus version from source requires the `-DENABLE_IBUS=ON` CMake option. (Default: OFF)  
> Binary packages are distributed with both frontends.  

This repository is based on [7ka-Hiira/hazkey](https://github.com/7ka-Hiira/hazkey), and the current version is **v0.2.50**.
