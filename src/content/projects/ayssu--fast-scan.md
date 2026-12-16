---
repo: "AYssu/fast-scan"
name: "fast-scan"
description: "Ultra-fast base address pointer chain search and comparison tool. Stars welcome 💕😘"
originalDescription: "超快基址锁链查找对比工具 欢迎stars💕😘"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AYssu/fast-scan"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [65, 20]
stars: 85
forks: 14
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-01-15T05:33:47Z"
lastCommitAt: "2026-12-16T16:20:54Z"
lastReleaseAt: "2025-02-25T13:29:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 35
maintainers: ["AYssu"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ebdd8c019fe8b81a55bcc1bb5634c9865896606ff4fcbd0e3d5cb99a87e3ff4/AYssu/fast-scan"
---

FastScan 是面向 Android 的指针链扫描与验证工具。选择目标进程、读取器和内存范围，围绕当前地址扫描链路；通过多次对比、过滤和逐级调试，检查链条是否仍然有效。

原生界面负责配置和结果操作，终端显示任务进度。需要在其他应用上操作时，可以使用悬浮窗与悬浮球；也可以连接 MCP 客户端协助执行查询与分析。

这个仓库提供安装包、使用文档、指针测试工具及配套模板，不是完整 Android 应用与扫描核心的源码仓库。

> 仓库版本：**3.0.10**，配套 SGG **0.1.6**、KPM **5.0.081131**。正式发布及下载以 Releases 为准。

## 本次更新

修复部分云手机无法获取应用进程、旧进程残留及部分环境启动核心失败的问题。Root 授权变化后自动复检，主界面与悬浮窗同步状态；加载失败会给出具体原因。SGG 内置核心已同步更新，完整包附 KPM v5 及三种配套读写库。

2026-12-17 已更新原 3.0.10 发布包；之前下载的用户请重新下载并覆盖安装。

## 下载安装

前往 [Releases](https://github.com/AYssu/fast-scan/releases) 下载已发布版本。以下是 3.0.10 的配套文件安排：

| 文件 | 适合谁 | 包含什么 |
| --- | --- | --- |
| **FastScan-Next-V3.0.10.zip** | 首次使用，或需要配套工具 | FastScan、SGG、Pointer Chain Test、离线手册、可选驱动、libfs C++ 与 Lua 模板。 |
| **FastScan-V3.0.10.apk** | 只需要安装或升级应用 | Android 安装包，支持 ARM64 与 x86_64。 |
| **Sea-GameGuardian-v0.1.6.apk** | 使用 SGG 内存工具与内置基址工具 | SGG 独立安装包，包名 `com.sea.tools`；完整包内位于 `ssg/`。 |
| **FastScan-Next-Manual.md** | 希望离线查阅操作 | 使用流程、参数说明、MCP 连接与常见问题。 |
| **SHA256SUMS** | 需要核对下载完整性 | 对应发布附件的 SHA-256 校验值。 |

- **ARM64 / arm64-v8a**：大多数 Android 手机。
- **x86_64**：对应架构的设备与 Android 模拟器。
- 最低安装要求为 **Android 7.0 / API 24**，不代表所有厂商系统与读取器均已验证。
