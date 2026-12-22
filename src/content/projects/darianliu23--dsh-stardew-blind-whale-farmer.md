---
repo: "Darianliu23/dsh-stardew-blind-whale-farmer"
name: "dsh-stardew-blind-whale-farmer"
description: "Blind Whale Farmer (Big Fat Fish Grows White Rice): let DeepSeek play Stardew Valley without a vision model (SMAPI mod + MCP + DSH plugin)"
originalDescription: "大肥鱼种白饭 Blind Whale Farmer: let DeepSeek play Stardew Valley without a vision model (SMAPI mod + MCP + DSH plugin)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Darianliu23/dsh-stardew-blind-whale-farmer"
language: "C#"
languages: ["C#"]
languagePcts: [93]
topics: ["deepseek", "dsh-plugin", "mcp", "smapi", "stardew-valley"]
stars: 57
forks: 9
openIssues: 2
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-31T07:52:21Z"
lastCommitAt: "2026-12-22T20:23:18Z"
lastReleaseAt: "2026-11-07T22:17:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 39
maintainers: ["Darianliu23"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f7fcc445dd0617d837e2a59197b8bb0a19557fa5344633b5feb185257660215/Darianliu23/dsh-stardew-blind-whale-farmer"
---

# Blind Whale Farmer (Big Fat Fish Grows White Rice)

**Let DeepSeek play Stardew Valley without vision**: a big fat fish that can farm (grow white rice) with its eyes closed 🐋🍚

`dsh-stardew-blind-whale-farmer`: a SMAPI Stardew Valley mod plus a DeepSeek Harness (DSH) plugin.

A single SMAPI mod. It converts the game screen into pure text (status, inventory, text map, object coordinates, crops, exits, dialog and shop contents) and passes it to DeepSeek. DeepSeek issues high-level instructions through function calling (tool calling), and the mod handles pathfinding, walking, using tools, planting, watering, talking, shopping, and sleeping. The whole process requires no screenshots and no vision model.

```
Game ──(read on main thread)──> Text observation ──> DeepSeek API ──> Tool call ──> Mod executes in game (pathfinding + native game actions)
  ^                                                                         |
  └──────────────────────── Result is written to action log, feeding the next round ─┘
```
