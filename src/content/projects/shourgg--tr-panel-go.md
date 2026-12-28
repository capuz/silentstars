---
repo: "ShourGG/tr-panel-go"
name: "tr-panel-go"
description: "A lightweight and high-performance Terraria server management panel backend built with Go     （轻量且高性能的泰拉瑞亚服务器管理面板后端，使用Go构建）"
readmeQualityOk: true
url: "https://github.com/ShourGG/tr-panel-go"
language: "Go"
languages: ["Go"]
languagePcts: [70]
topics: ["game-server-panel", "gin", "go", "golang", "monaco-editor", "self-hosted", "sqlite", "steamcmd", "tailwindcss", "terraria"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-20T10:48:58Z"
lastCommitAt: "2026-12-28T13:53:59Z"
lastReleaseAt: "2026-04-07T11:11:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 74
maintainers: ["ShourGG"]
openGraphImageUrl: "https://opengraph.githubassets.com/df17d685b825be7993954d671a4081d6456e42f367b745749b2a142b0e2116a7/ShourGG/tr-panel-go"
---

# TR Panel Go

### 轻量、高性能、面向自部署的泰拉瑞亚全栈 Web 管理面板

*基于 Go 1.24 + Vue 3 构建 · 单文件零依赖部署 · 原版 / tModLoader / TShock 5 & 6 三端通吃*

**[✨ 核心亮点](#核心亮点) · [🚀 快速安装](#快速安装) · [🖼️ 界面预览](#界面预览) · [🧩 功能全景](#功能全景) · [🛠️ 技术栈](#技术栈) · [⚡ 性能基准](#性能基准) · [📦 构建与发布](#本地构建与发布) · [💬 问题反馈](https://github.com/ShourGG/tr-panel-go/issues)**

---

## ✨ 核心亮点

**TR Panel Go** 是一款专为泰拉瑞亚（Terraria）开服玩家与服主打造的一体化 Web 管理面板，将 Vue 3 前端完整内嵌进单一 Go 二进制中，兼顾极致性能与开箱即用体验。

      静态编译纯 Go 二进制（约 15MB），完整内嵌前端资源，无需 Node.js / Docker / 外部数据库，一条命令即可落地 systemd 服务。
      同时支持 <b>原版 Terraria</b>、<b>tModLoader 模组服</b> 与 <b>TShock 5 / 6 插件服</b>；一键在「多房间模式」与「插件服模式」之间切换。
      内置 SteamCMD 一键部署、创意工坊搜索下载、模组配置组管理、TShock 插件热管理、Monaco 可视化改配置与数据库直连。
      基于 PTY 与 WebSocket 的实时终端流（延迟 &lt;50ms），支持 ANSI 彩色日志、实时过滤搜索与直接下发服务端命令。
      内置 Cron 定时任务（自动备份/重启/清理/广播）、在线文件管理、短时下载票据、反代限流保护与 SQLite WAL 事务恢复。
      原生支持 <b>简体中文 / English</b> 无缝切换、亮色 / 暗色 / 跟随系统三态主题，以及面板与安装脚本的自动版本检测更新。

---

## 🚀 快速安装

> **Important**
>
> **系统要求**：Linux `amd64`，支持 **Ubuntu 24.04 LTS** 和 **Debian 12**，需运行 systemd。请勿将 `80`、`443` 或已被其他服务占用的端口用作面板端口。
