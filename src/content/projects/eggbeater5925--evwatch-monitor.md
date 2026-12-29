---
repo: "Eggbeater5925/evwatch-monitor"
name: "evwatch-monitor"
description: "电巡 · Full-platform monitoring of e-bike batteries and charging piles (macOS/Windows/Android/iOS) - Supports automatic charging stop for 小哈智电/台铃/铁塔/麦希充/荟铭/充电啦/雷风, adapted for iOS Dynamic Island, HyperOS Super Island/rear screen, and ColorOS fluid cloud"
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
lastCommitAt: "2026-12-29T14:32:43Z"
lastReleaseAt: "2026-12-25T11:43:46Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 68
undervaluedScore: 51
maintainers: ["Eggbeater5925", "ashamedgod", "LittleTurtle2333"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b7a1103bc854c9e131f4126033638f93ed04d9aab67b0962cc83f24ea3151e9/Eggbeater5925/evwatch-monitor"
---

# evwatch 电巡

**Full-platform monitoring tool for e-bike batteries and charging piles**

Go core library · MyGo native cross-platform GUI (macOS / Windows / Android / iOS) · Headless CLI · Background daemon service

[Interface Preview](#界面预览) · [Installation & iOS Self-Signed Source](#安装与-ios-自签源) · [Core Features](#核心功能) · [Quick Start](#快速开始) · [Tailing Voltage Charging Strategy](#台铃电压充电策略20-移植自原版判充规则) · [Project Structure](#项目结构与开发)

---

> **Note**
>
> **v2.0.22 Highlights**
> - **Desktop Daemon + GUI single-engine coordination (EasyTier mode)**: Added the `internal/daemonrpc` local authenticated HTTP RPC channel. When the desktop app detects that `evwatch daemon` is online, the GUI automatically stops duplicate polling and instead syncs status and structured logs in real time from `daemon` (background auto-stop logs are visible directly on the desktop "Logs" page). Clicking "Refresh" notifies `daemon` to collect immediately. On mobile or when `daemon` is not running, it seamlessly falls back to local polling.

---
