---
repo: "mingzun09/FeatherTune"
name: "FeatherTune"
description: "Scenario-based power and scheduling tuning module for the OnePlus 15 / SM8850: everyday power saving without stutter; gaming handed to scx/hmbird, which only handles thread placement and frame budget; works with KSU/Magisk/APatch and includes a MIUIX-style WebUI."
originalDescription: "一加15 / SM8850 场景化功耗与调度调校模块：日常省电不涩、游戏交给 scx/hmbird 只做线程归位与帧预算，KSU/Magisk/APatch 通用，带 MIUIX 风格 WebUI"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mingzun09/FeatherTune"
language: "Rust"
languages: ["Rust"]
languagePcts: [54]
topics: ["android", "apatch", "battery", "kernelsu", "magisk", "oneplus", "powersave", "sched-ext", "sm8850", "webui"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-10T16:32:22Z"
lastCommitAt: "2026-12-21T14:40:47Z"
lastReleaseAt: "2026-12-15T12:05:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 51
maintainers: ["mingzun09"]
openGraphImageUrl: "https://opengraph.githubassets.com/13a6e60ff9fd394f7c050c64c034887d481186acff624c9ab390c9cd254c1010/mingzun09/FeatherTune"
---

# 羽量调校 · FeatherTune

**A module for Snapdragon SM8850 (OnePlus 15, etc.) featuring the Google ADPF-paradigm primary scheduler, a three-tier core allocation dual engine, and multi-protocol 120W constant-voltage charging control**

Zero-dependency Rust Daemon · Google ADPF Per-Task UClamp PID & Thermal Headroom · 3-Tier Core Allocation (`cpuset` + `affinity` / `hmbird`) · Event-Driven (`poll` + `inotify` + `evdev`) · Multi-Protocol 120W CV & Velocity-PI Charging · Live Charging Curve Recorder · ColorOS 17 Living Flow WebUI

[Core Philosophy](#核心理念) · [Architecture Overview](#架构一览) · [ADPF Main Scheduling Loop](#adpf-主调度闭环) · [Core Allocation Dual Engine](#核心分配双引擎core-allocation) · [Scheduling Policies](#调度策略) · [Multi-Protocol Constant-Voltage Charging](#多协议恒压充电与温控闭环一加-15--13) · [Safety & Stability](#安全与稳定边界) · [Installation & Usage](#安装与使用) · [Build & Verification](#构建与验证) · [Documentation Index](#文档索引)
