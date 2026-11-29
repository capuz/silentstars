---
repo: "Railgun19457/AstrBotAdapter"
name: "AstrBotAdapter"
description: "A plugin that connects Minecraft servers with AstrBot, supporting cross-chat messaging, server status monitoring, and remote command execution."
originalDescription: "一个用于连接 MC服务器和 AstrBot 的插件，支持消息互通、服务器状态监测和远程指令执行。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Railgun19457/AstrBotAdapter"
language: "Java"
languages: ["Java"]
languagePcts: [99]
stars: 5
forks: 2
openIssues: 1
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2025-11-09T11:24:18Z"
lastCommitAt: "2026-11-29T12:21:42Z"
lastReleaseAt: "2026-11-29T12:28:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 52
maintainers: ["Railgun19457"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6fa45eefdb2ab571b137c61dc12c11986942a94f493f23ab894b3d4389fe863/Railgun19457/AstrBotAdapter"
---

# AstrBotAdapter

A multi-platform adapter plugin (v3) that connects Minecraft servers with [AstrBot](https://github.com/AstrBotDevs/AstrBot). Together with [astrbot_plugin_minecraft_adapter](https://github.com/Railgun19457/astrbot_plugin_minecraft_adapter), it provides cross-platform chat interoperability, server and player queries, in-game AI chat, and controlled remote command execution.

## Core Features

- **Multi-platform support**: A single repository builds three server artifacts: **Paper / Folia**, **Velocity**, and **Fabric**.
- **Built-in end-to-end encryption protocol**: Implemented over a single WebSocket connection, featuring Ed25519 identity authentication, one-time pairing pinning, X25519 forward-secret key exchange, and AES-256-GCM frame encryption (supports direct `ws://` or reverse-proxied `wss://` connections).
- **Velocity proxy network collaboration**: Installing Velocity alone automatically discovers backend servers and provides status, player lists, and message interoperability.
