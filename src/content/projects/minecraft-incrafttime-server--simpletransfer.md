---
repo: "Minecraft-InCraftTime-Server/SimpleTransfer"
name: "SimpleTransfer"
description: "Smart transfer routing plugin with ping monitoring"
originalDescription: "Smart transfer routing plugin with ping monitoring"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Minecraft-InCraftTime-Server/SimpleTransfer"
language: "Java"
languages: ["Java"]
languagePcts: [91]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-11-09T16:29:14Z"
lastCommitAt: "2026-12-06T12:21:14Z"
lastReleaseAt: "2025-12-08T14:11:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 50
maintainers: ["MineSunshineone"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7acdd30804aaf8e99b067f83f83507904bf20761a8238bc42a10ace0d5f0166/Minecraft-InCraftTime-Server/SimpleTransfer"
---

# SimpleTransfer

Selects a Velocity entry for Minecraft Java players.

The plugin sends the target entry's domain and port to the client. The client then connects to the target entry.

**This is not a backend teleport plugin.** The plugin does not keep game sessions across proxies. Inventory, coordinates, and other game data require the backend to provide synchronization.

[Installation](#环境与安装) / [Configuration](#快速配置) / [Commands](#命令与权限)

## Use Cases

- Provide different entries for players on different carriers.
- Select entries by domain, geographic location, or player identifier (UUID).
- Remember player choices, and suggest other entries when high latency persists.

You must first prepare working proxy entries. The plugin does not create proxies, provide network acceleration, or provide DDoS protection.
