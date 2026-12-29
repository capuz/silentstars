---
repo: "metty777/desay-23mm-headunit"
name: "desay-23mm-headunit"
description: "Research notes and tools for installing third-party APKs on the Toyota China 8155 head unit (DESAY SV 23MM platform, Android 11): feasible paths, every method tried (successful and failed), and source code for the gateway, assistant, and command bridge"
originalDescription: "丰田中国 8155 车机（德赛西威 23MM 平台，Android 11）安装第三方 APK 的研究记录与工具：可行路径、全部尝试过的方法（成功/失败）、网关/助手/命令桥源码"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/metty777/desay-23mm-headunit"
language: "Java"
languages: ["Java", "Go"]
languagePcts: [51, 31]
topics: ["android-automotive", "apk-install", "avalon", "head-unit", "reverse-engineering", "toyota", "desay-sv", "qualcomm-8155"]
stars: 15
forks: 5
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-02T16:21:43Z"
lastCommitAt: "2026-12-29T08:07:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 35
maintainers: ["metty777"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a3e2e3ea826d1006c7615c1085c280c082d01270834ffded3ea6624167c4776/metty777/desay-23mm-headunit"
---

**Without root and without changing the system: research notes and tools for installing any app on a Toyota 8155 head unit**

> 🎯 Research notes and tools for installing third-party APKs on the Toyota China 8155 head unit (DESAY SV **23MM** platform, Android 11).\
> 📝 Recorded on a 2024 Asian Dragon 2.5L XLE Premium edition (firmware `SWX157`). Should in principle support other 8155 models of the same generation.\
> 🧑‍🤝‍🧑 A car owner and two rounds of AI collaboration, from "can't install a single app" to "tap around in the Sofa Butler, install, and it just works."\
> 💾 This project was only tested on firmware SWX157; other versions are untested. For reliable reproduction, upgrading the head unit to SWX157 first is recommended.\
> ⬆️ **General advice, not tested in this project:** The usual sequence for same-generation 8155 units is 109 → 128 → 150 → 157. The car this project was built on came with `SWX157` and never went through a cross-version upgrade. Cross-version jumps (e.g. 109 straight to 157) are unverified, so upgrade version by version. Per the repository's scope, firmware is not provided.
