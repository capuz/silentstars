---
repo: "Railgun19457/astrbot_plugin_minecraft_adapter"
name: "astrbot_plugin_minecraft_adapter"
description: "AstrBot Minecraft Adapter"
originalDescription: "AstrBot Minecraft 适配器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Railgun19457/astrbot_plugin_minecraft_adapter"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 1
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-09T12:25:56Z"
lastCommitAt: "2026-11-29T12:22:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 69
undervaluedScore: 34
maintainers: ["Railgun19457"]
openGraphImageUrl: "https://opengraph.githubassets.com/63e2c31c5a94ac0c655a2a6102e46a76b421a7c07fe7284a1961f593cb80c95b/Railgun19457/astrbot_plugin_minecraft_adapter"
---

# AstrBot Minecraft Adapter

The official adapter plugin (v3) that connects Minecraft servers with AstrBot. It supports **Paper / Folia / Fabric standalone servers**, **Velocity proxy networks**, and **native direct connections (Ping / Query / RCON)** that require no plugin installation.

## Core Features

- **Cross-platform two-way communication**: Supports two-way forwarding between group chats and the MC public chat (default prefix `*`), as well as join/leave and Velocity server-switch notifications. After a message is delivered, the original message can automatically receive an emoji reaction.
- **Typst query cards**: `/mc status` (summarizes multi-server status, the real `server-icon.png` icon, TPS/MSPT, memory, and uptime), `/mc list` (grouped by sub-server, with player skin avatars and latency), and `/mc player` (online/offline status, OP badge, health/hunger/XP progress bars, world/biome/coordinates/playtime, etc.). When `text2image` is disabled or the query is made in-game, it automatically falls back to plain text.
- **In-game AI chat**: Built-in `minecraft` message platform adapter.
