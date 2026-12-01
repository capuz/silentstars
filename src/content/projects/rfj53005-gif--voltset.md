---
repo: "rfj53005-gif/VoltSet"
name: "VoltSet"
description: "Android Root utility for SM8850 OEM CPU voltage adjustment (qcom_voltage_adj + dynamic pdp_cdb parser + compatibility inspector + SCMI monitor)"
originalDescription: "Android Root utility for SM8850 OEM CPU voltage adjustment (qcom_voltage_adj + dynamic pdp_cdb parser + compatibility inspector + SCMI monitor)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rfj53005-gif/VoltSet"
language: "Kotlin"
languages: ["Kotlin", "JavaScript"]
languagePcts: [66, 22]
stars: 74
forks: 6
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-24T10:30:32Z"
lastCommitAt: "2026-12-01T09:05:09Z"
lastReleaseAt: "2026-12-01T08:49:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 73
undervaluedScore: 15
maintainers: ["rfj53005-gif"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c249a6d8aae9f763a7f863a77278b096f8a03fc27a75f4f894d813e8b0cff4e/rfj53005-gif/VoltSet"
---

# VoltSet · SM8850 OEM Set + Adreno GPU Undervolting and Stability Tool (`v0.6.3`)

A purely local Root undervolting, hardware limit analysis, power monitoring, and stability validation tool for **Qualcomm Snapdragon 8 Elite Gen 5 (`SM8850` / 6.12 Android 16)**. It also provides an **Android client (Jetpack Compose)** and a **KernelSU WebUI module (`voltset-sm8850-ksu`)**.

> **Caution**
>
> **For personal debugging and research only.** Undervolting, overclocking, or modifying the GPU frequency/voltage table in `vendor_boot` risks black screens, freezes, reboots, or failure to boot. **For GPU modifications, it is strongly recommended to first export an original vendor backup and confirm that AVB (`vbmeta`) verification is disabled or properly handled.**

---
