---
repo: "Eggbeater5925/evwatch-monitor"
name: "evwatch-monitor"
description: "Electric Vehicle Battery and Charging Pile Monitoring Across All Platforms (macOS/Windows/Android/iOS) - Supports automatic charging stop for Xiaoha Zhidian / Tailing / Tower / Maixichong / Huiming / Chongdianla / Leifeng, adapted for the iOS Dynamic Island, HyperOS Super Island/rear screen and ColorOS Fluid Cloud"
originalDescription: "电巡 · 电动车电池与充电桩全平台监控 (macOS/Windows/Android/iOS) - 支持小哈智电/台铃/铁塔/麦希充/荟铭/充电啦/雷风自动停充，适配 iOS 灵动岛、HyperOS 超级岛/背屏与 ColorOS 流体云"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Eggbeater5925/evwatch-monitor"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["chinatower", "xiaoha", "monitor", "android", "battery", "dynamic-island", "golang", "ios", "live-updates", "tailg"]
stars: 10
forks: 6
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-27T04:09:28Z"
lastCommitAt: "2026-12-29T13:38:33Z"
lastReleaseAt: "2026-12-25T11:43:46Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 68
undervaluedScore: 51
maintainers: ["Eggbeater5925", "ashamedgod", "LittleTurtle2333"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b7a1103bc854c9e131f4126033638f93ed04d9aab67b0962cc83f24ea3151e9/Eggbeater5925/evwatch-monitor"
---

# evwatch 电巡

**Monitoring tool for electric vehicle batteries and charging piles across all platforms**

Go core library · MyGo native cross-platform GUI (macOS / Windows / Android / iOS) · Headless CLI · Background daemon service

[Preview](#界面预览) · [Installation and iOS Self-Signed Source](#安装与-ios-自签源) · [Core Features](#核心功能) · [Quick Start](#快速开始) · [Tailing Voltage Charging Strategy](#台铃电压充电策略20-移植自原版判充规则) · [Project Structure and Development](#项目结构与开发)

---

> **Note**
>
> **v2.0.20 highlights**
> - **Dynamic Island full-charge status and cross-battery switching**: After a battery is fully charged, the Dynamic Island shows 'Fully charged 100%' and collapses automatically after 2 minutes. It is no longer overridden by Tailing's 'reached top' status. When switching between batteries, the Activity is rebuilt automatically to prevent titles from getting mixed up.
> - **Unified automatic pile stop on full charge for all platforms**: The desktop and mobile GUI polling now officially uses `StopDecider` + `ChargerAdapter` for automatic charging stop (supporting Tower / Maixichong / Huiming / Chongdianla / Leifeng).
