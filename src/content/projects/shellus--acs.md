---
repo: "shellus/acs"
name: "acs"
description: "A desktop launcher for managing official accounts, custom APIs, and standalone proxies for Codex and Claude; Rust shared core + Tauri GUI + standalone CLI"
originalDescription: "管理 Codex 与 Claude 的官方账号、自定义 API 与独立代理的桌面启动器；Rust 共享核心 + Tauri GUI + 独立 CLI"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/shellus/acs"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-08-14T01:17:40Z"
lastCommitAt: "2026-12-14T09:38:28Z"
lastReleaseAt: "2026-12-09T11:24:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 55
maintainers: ["shellus", "zzc059"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b7e705663b65d7eba549695c3658a3575497686455c58f8be6e733f071d1b38/shellus/acs"
---

# acs

Manages Codex and Claude official account switching, custom APIs, standalone proxies, and Agent environments, plus Antigravity official account switching, desktop standalone proxy, and launch. Built with a Rust shared core, a Tauri desktop interface, and a standalone command-line entry point. AGS's environment management capabilities have been merged into acs, and AGS is retired; environment data continues to be stored in a separate private Git repository.

[下载发布版本](https://github.com/shellus/acs/releases/latest) · [账号与 CLI](https://github.com/shellus/acs/blob/HEAD/docs/features/usage.md) · [Agent 环境](https://github.com/shellus/acs/blob/HEAD/docs/features/agent-environment.md) · [架构和行为边界](https://github.com/shellus/acs/blob/HEAD/docs/dev-spec/application-behavior.md)

## 支持范围

| 平台 | 入口 | 分发依赖 |
| --- | --- | --- |
| Windows x64 | Tauri GUI（`acs-gui.exe`）、CLI（`acs.exe`） | GUI 使用 WebView2；安装包可在缺失时安装运行时，便携 EXE 要求已安装 WebView2 |
| macOS Intel / Apple Silicon | 通用 Tauri GUI（`.app`）、CLI | GUI 使用系统 WKWebView；桌面启动还要求官方客户端支持当前 CPU 和系统版本 |
| Linux x64 | 独立 CLI | musl 静态二进制，不依赖 Tauri、WebView、Node.js 运行时或外部 SQLite 动态库 |
