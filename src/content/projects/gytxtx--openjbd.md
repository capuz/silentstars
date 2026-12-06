---
repo: "gytxtx/OpenJBD"
name: "OpenJBD"
description: "OpenJBD: a Jiabaida (JBD) BMS dashboard for Android."
originalDescription: "OpenJBD：适用于 Android 系统的嘉佰达(Jiabaida) BMS 仪表板。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/gytxtx/OpenJBD"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android-app", "battery-monitor", "bluetooth-le", "bms", "jbd", "jiabaida", "jiabaida-bms", "jetpack-android", "jetpack-compose", "kotlin"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-10T15:07:48Z"
lastCommitAt: "2026-12-06T12:24:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 35
maintainers: ["gytxtx"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce8bc5731f484025e43af8ca3f54081b84ffee8c9f810d4ce2283057db23bede/gytxtx/OpenJBD"
---

# OpenJBD

[English](https://github.com/gytxtx/OpenJBD/blob/HEAD/README.en.md) | Simplified Chinese

OpenJBD is a local Android BLE monitoring app for **JBD (Jiabaida / Xiaoxiang Electric)** BMS. The project's positioning is very clear: open the app, connect to the battery, and quickly view key status. It requires no account, connects to no cloud service, uploads no data, and exposes no high-risk parameter modification entry points.

## Design Trade-offs

The original Xiaoxiang Electric client is feature-rich, but it also includes an account system, cloud APIs, device binding, QR scanning, firmware OTA, and many parameter calibration and modification screens. OpenJBD takes a lighter approach:
