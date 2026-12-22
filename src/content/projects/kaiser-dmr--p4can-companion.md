---
repo: "Kaiser-DMr/p4can-companion"
name: "p4can-companion"
description: "Native iOS/macOS companion for P4-CAN Universal (ESP32-P4) · P4-CAN 原生 iOS/macOS 控制台"
readmeQualityOk: true
url: "https://github.com/Kaiser-DMr/p4can-companion"
language: "C"
languages: ["C", "HTML"]
languagePcts: [45, 35]
topics: ["can-bus", "esp32-p4", "ios", "swiftui", "tesla"]
stars: 83
forks: 25
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-17T17:36:57Z"
lastCommitAt: "2026-12-22T12:45:41Z"
lastReleaseAt: "2026-11-25T08:51:35Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 36
maintainers: ["jiuwei95", "Kaiser-DMr"]
openGraphImageUrl: "https://opengraph.githubassets.com/23ac8df04687ed77ecca8b323e9c87ee663137750fbad66460edf9e01de237de/Kaiser-DMr/p4can-companion"
---

# P4管家 · P4CAN Companion

P4-CAN Universal / T2CAN Universal 的原生 iOS / iPadOS / macOS 控制台<br>
Native iOS / iPadOS / macOS companion for P4-CAN Universal and T2CAN Universal

**[下载 / Download](https://github.com/Kaiser-DMr/p4can-companion/releases/latest)** · [简体中文](#简体中文) · [English](#english)

> **Warning**
>
> 本项目与 Tesla, Inc. 无关联。CAN 注入有风险，请只在驻车或封闭场地使用，并遵守当地法律。<br>
> Not affiliated with Tesla, Inc. CAN injection is risky. Use only while parked or on a closed course, and follow local laws.

---

## 简体中文

### 简介

支持两种硬件：

- **P4-CAN Universal**（ESP32-P4，三路 CAN）
- **T2CAN Universal**（LilyGO T-2Can，MCP2515 + TWAI 两路 CAN）

SwiftUI + UIKit，不是网页套壳；所有状态直接来自设备 HTTP API，写入后回读校验。
