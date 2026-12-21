---
repo: "BA3MCP/HamRadio"
name: "HamRadio"
description: "Minecraft Amateur Radio Simulation Mod (26.2 / Fabric)"
originalDescription: "Minecraft 业余无线电模拟模组（26.2 / Fabric）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/BA3MCP/HamRadio"
language: "Java"
languages: ["Java"]
languagePcts: [91]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-21T13:23:05Z"
lastCommitAt: "2026-12-21T14:31:21Z"
lastReleaseAt: "2026-12-21T14:06:57Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 17
maintainers: ["BA3MCP"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8db08be04bdd78f3b6147d9dbeeaa654fc6830cb8b98fe36bae0ee3811e4240/BA3MCP/HamRadio"
---

Minecraft Java Edition: 26.2
Loader: Fabric 0.20.1
Java to run the game: 25; JDK for source builds: 25.

## Changelog

### 3.2.1

* **FT8 transmit duration fix**: Changed from 0.6 seconds (12 ticks) to 12.65 seconds (253 ticks), precisely aligned with the 15-second slot of 300 ticks. The transmit state and audio no longer cut off right after starting.
* **FT8 list echoes own messages**: After transmitting, the message list shows the CQ/QSO messages you sent, prefixed with `TX` and with a light yellow background, to distinguish them from received signals and make it easy to confirm what was actually sent.
* **Relaxed dependency version constraints**: Fabric Loader, Minecraft, and Fabric API changed from exact matches to minimum version requirements, so newer loader and API versions are no longer rejected.
* Fixed the metadata author field.
