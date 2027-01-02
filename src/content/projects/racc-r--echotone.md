---
repo: "Racc-r/EchoTone"
name: "EchoTone"
description: "A collection of software for remote control, file sharing, and more."
originalDescription: "一个远程控制、分享文件等集合软件。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Racc-r/EchoTone"
language: "Dart"
languages: ["Dart"]
languagePcts: [84]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 9
createdAt: "2026-12-03T03:41:50Z"
lastCommitAt: "2027-01-02T10:42:26Z"
lastReleaseAt: "2027-01-02T10:41:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 53
maintainers: ["Racc-r"]
openGraphImageUrl: "https://opengraph.githubassets.com/c24e9bdcef9b2e24697b3f326b8c60c69af99a0ea41144c9830584787571ffe2/Racc-r/EchoTone"
discussionCount: 2
---

# EchoTone Android 应用

## 版本
- Release：versionName `BETA-0.1.0.6-261230.0.1`，versionCode `106`；applicationId 为 `com.qikexing.echotone`。
- Debug：versionName `BETA-0.1.0.0-72.0.1`，versionCode `72`；applicationId 为 `com.qikexing.echotone.debug`。
- "当前 APP 版本"在 Android 运行时通过 `PackageManager` / `PackageInfoCompat` 读取真实安装包的 `versionName` 与 `versionCode`；构建注入值仅作为测试或特殊打包覆盖，不再依赖更新检查器里的陈旧常量。
- UI：按 `flutter_miuix` / Miuix Skill 的 HyperOS 风格组件组织；本地 Skill 指南位于 `.claude/skills/flutter-miuix/`。

## 技术栈
- 应用层：Flutter / Dart（界面、交互、状态）。
- 原生性能层：Rust crate（`rust/`），按 Flutter 官方 FFI 文档通过 `dart:ffi` 绑定 C ABI 静态符号；Rust 内部完成帧队列、底栏位置 EMA 平滑、Peer 去重与消息 ID 计数。
- Android 壳：Kotlin FlutterActivity；Gradle 在构建时执行 Cargo，把 Android cdylib 拷贝到 jniLibs 并随 APK 打包。
- 官方依据：Flutter Native interop / Bind to native code using FFI；平台通道适合序列化消息，FFI 适合大帧数据直连低延迟调用。
