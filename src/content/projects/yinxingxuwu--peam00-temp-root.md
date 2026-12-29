---
repo: "yinxingxuwu/peam00-temp-root"
name: "peam00-temp-root"
description: "Temporary root without unlocking BL: OPPO Reno4 SE 5G (PEAM00) / ColorOS 12 / 4.14.186 kernel window write → SukiSU-Nova LKM + companion App"
originalDescription: "免解锁 BL 的临时 root：OPPO Reno4 SE 5G (PEAM00) / ColorOS 12 / 4.14.186 内核窗口写 → SukiSU-Nova LKM + 配套 App"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yinxingxuwu/peam00-temp-root"
language: "C++"
languages: ["C++", "C", "Kotlin"]
languagePcts: [32, 26, 20]
topics: ["android", "arm64", "coloros", "kernel-exploit", "kernelsu", "lsposed", "mt6853", "oppo", "root", "security-research"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-18T22:03:48Z"
lastCommitAt: "2026-12-29T17:57:28Z"
lastReleaseAt: "2026-12-29T17:57:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 43
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/65b62d36c99de4c9872597d6ebf5cb128f85f84c88740dfbff763bb097eaa839/yinxingxuwu/peam00-temp-root"
---

# PEAM00 temporary root (4.14.186 / ColorOS 12)

> **New client TideRoot**: `lsprivapp/` is the 2026-12 auto-retry + auto-activation App (KASLR image target, dual binary/policy switching, automatic CPU priority on big cores 6/7, dynamic device/kernel adaptation, boot_id resume).
> Source code and the prebuilt APK are at [`lsprivapp/README.md`](https://github.com/yinxingxuwu/peam00-temp-root/blob/HEAD/lsprivapp/README.md) and `lsprivapp/dist/tideroot_1.0.apk`. The old `rootapp/`, `exploit/`, and `suki/` are kept as historical/low-level references.

On the **OPPO Reno4 SE 5G (PEAM00)**, without unlocking BL, flashing, or modifying system partitions, a kernel window write chain gives temporary root, and **SukiSU-Nova** (a fork of KernelSU) is loaded as a kernel module (LKM).
The same codebase also includes the adaptation payload for **PEAT00** (verified on real devices by the community), plus an offline "auto-adaptation" tool for new models (`tools/` + App entry point, see [`docs/AUTOPORT.md`](https://github.com/yinxingxuwu/peam00-temp-root/blob/HEAD/docs/AUTOPORT.md)).
