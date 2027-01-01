---
repo: "mymolasses/teslalab"
name: "teslalab"
description: "TeslaLab vehicle cockpit console, LD_PRELOAD hook, and deployment bundle"
readmeQualityOk: true
url: "https://github.com/mymolasses/teslalab"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [50, 24]
stars: 19
forks: 14
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-27T11:57:53Z"
lastCommitAt: "2027-01-01T11:40:23Z"
lastReleaseAt: "2027-01-01T11:42:04Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 60
undervaluedScore: 48
maintainers: ["mymolasses", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b729ada7077a36a45b9d53ba848cd090aadf8dda312f21bea93f46a28d9a551/mymolasses/teslalab"
---

# TeslaLab

TeslaLab 是一款特斯拉车载控制台，在同一页面管理车载应用、查看车辆配置和排查连接问题。

**[下载 v3.6.1](https://github.com/mymolasses/teslalab/releases/tag/v3.6.1)** · [项目须知](#项目须知) · [AI 辅助安装](#ai-辅助安装与适配提示词一键复制发给你的-ai) · [功能概况](#功能概况) · [界面预览](#界面预览) · [FSD 降级处理](#fsd) · [无线网络排查](#无线网络排查) · [功能清单](#功能清单) · [构建与发布](#构建与发布) · [更新日志](https://github.com/mymolasses/teslalab/blob/HEAD/CHANGELOG.md) · [友情链接](#友情链接与致谢)

## v3.6.1 正式版

优化 FSD / 导航 Feature 配置（恢复 `disable_recalc_alt_plans_in_eta_update` 和 `disable_charging_site_maps` 为 `true`，移除 `force_valhalla_speed_limits`，补回 4 项原厂定位/航位推算/成本缓存开关），同步更新 4567 拦截配置与手动下发脚本。完整改动见 [更新日志](https://github.com/mymolasses/teslalab/blob/HEAD/CHANGELOG.md#361)。

## 项目须知

**已购买 FSD，但入口消失或 APE 从 `self-driving` 变为 `enhanced`？** [查看 FSD 降级处理说明 →](#fsd)

> **Caution**
>
> **先核对固件，停稳并挂入 P 挡后再操作。** 项目适配基线为 **AMD MCU3 · 固件 `2026.26.200.11` · 内核 `5.4.302-INFOZ`**。其他固件、Intel MCU2 或 OTA 更新后的车机，请先重新核对兼容性，切勿直接套用原有补丁或偏移。v3.6.0 延续 v3.5.2 的本地回归（含 `libasound` 预加载、完整固件清理、原生弹窗样式、Apple Music 解除静音与凭据脱敏）。
