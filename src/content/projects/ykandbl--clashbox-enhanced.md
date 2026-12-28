---
repo: "ykandbl/ClashBox-Enhanced"
name: "ClashBox-Enhanced"
description: "HarmonyOS NEXT ClashBox self-maintained enhanced branch with improved VPN stability, subscription compatibility, node testing, and unsigned HAP releases"
readmeQualityOk: true
url: "https://github.com/ykandbl/ClashBox-Enhanced"
language: "ArkTS"
languages: ["ArkTS", "JavaScript"]
languagePcts: [53, 36]
stars: 21
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-09-24T07:53:59Z"
lastCommitAt: "2026-12-28T14:32:41Z"
lastReleaseAt: "2026-12-28T14:33:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 23
maintainers: ["ykandbl"]
openGraphImageUrl: "https://opengraph.githubassets.com/9dd303689e851102d29d123f075c10ce867716967f30ca8b6e41b5da98cdfb57/ykandbl/ClashBox-Enhanced"
---

[中文](#中文) · [English](#english) · [Releases](https://github.com/ykandbl/ClashBox-Enhanced/releases) · [上游项目](https://github.com/xiaobaigroup/ClashBox)

## 中文

基于 [ClashBox](https://github.com/xiaobaigroup/ClashBox) 的 HarmonyOS 自维护分支，从上游 `1.7.4` 分叉继续维护，当前版本 `2.2.1`，支持 HarmonyOS 5.0.5 (API 17) 及以上系统（已适配 HarmonyOS 7 / API 26）。

> Release 里提供的是**未签名 HAP**，下载后需要用自己的 HarmonyOS 签名证书重新签名才能安装。

### 主要改动

- **内核与网络**：升级至 Mihomo `v1.19.36-ohos.r45` 及配套 gVisor，内置最新 MetaCubeX Geo 数据库。接入物理网卡 DNS 同步与防自环过滤、切网/切节点时的 DoH 与 DNS 连接池重置、TUN / Fake-IP 冲突自检、物理网卡识别修复，以及 `ProcessBridge` 的 UID 缓存优化，减少切网、休眠恢复及长连接应用（Telegram、ChatGPT、Gemini 等）的断流与反复重连。
- **UI 与系统适配**：适配 HarmonyOS 7 原生「沉浸光感」悬浮底栏，低版本系统（API 17–25）和平板侧栏自动回退到传统样式；代理页支持多关键词实时搜索节点；设置内「运行诊断」支持一键复制脱敏报告、查看物理网卡/DNS 自检与一键连通性体检；移除第三方机场账号登录和额度查询代码，整理了配置卡片和添加配置页的排版。
- **订阅与测速**：修复订阅拉取、URL 首尾空格 404、冷启动误报「核心待重载」等问题；重写一键网络测速，跳过占位信息节点，支持中途取消并缩短单节点超时。
- **应用内检查更新**：在「设置 → 关于 → 检查更新」可直接查看更新说明与全版本累计下载量，支持一键下载未签名安装包并分享去签名。
- **本地构建内核**：仓库包含 `libflclash` 的 Go / N-API 封装、Mihomo 与 gVisor 子模块、VPN Extension / TUN / IPC 适配层和构建脚本。预编译 `.so` 不放进 Git，运行构建脚本时会在本地自动编译。

完整更新记录见 [RELEASE_HISTORY.md](https://github.com/ykandbl/ClashBox-Enhanced/blob/HEAD/RELEASE_HISTORY.md)。
