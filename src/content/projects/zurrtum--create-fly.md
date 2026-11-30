---
repo: "ZurrTum/Create-Fly"
name: "Create-Fly"
description: "Minecraft Create mod porting to fabric"
readmeQualityOk: true
url: "https://github.com/ZurrTum/Create-Fly"
language: "Java"
languages: ["Java"]
languagePcts: [99]
stars: 153
forks: 70
openIssues: 81
closedIssues: 298
watchers: 8
contributors: 7
recentReleases: 0
createdAt: "2025-09-13T12:00:12Z"
lastCommitAt: "2026-11-30T15:15:48Z"
lastReleaseAt: "2025-09-21T17:59:59Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 45
maintainers: ["ZurrTum", "KKW557"]
openGraphImageUrl: "https://opengraph.githubassets.com/bbb263014f14c3fc28e578f4553dad75b91fd7af0ccab6a0145c1ee7b26de8dd/ZurrTum/Create-Fly"
fundingLinks: ["PATREON:https://patreon.com/ZurrTum"]
---

# Create Fly

### Higher version Create mod porting to Fabric
### Download the latest version of Create-Fly:

https://www.curseforge.com/minecraft/mc-mods/create-fly/files/all?page=1&pageSize=20

### 1. What the project specifically does or adds

- This is a Fabric fork of [Create](https://github.com/Creators-of-Create/Create).
  The official [Create Fabric](https://github.com/Fabricators-of-Create/Create) fork has not released a version 1.21.1
  or higher. it has been a year since then.
- Minecraft uses a new rendering method in higher versions: item models use a dedicated rendering folder, rendering uses
  a rendering pipeline, Entity, BlockEntity and GUI rendering is changed to extract the state first and then render,
  which requires
  creating special rendering for GUI elements.
- Minecraft uses a new data loading method that can capture error messages, which requires a lot of changes to be
  compatible.
- The original Fabric fork was ported using Porting-Lib, which actually required implementing many NeoForge features.
  This project uses a mixin specifically for Create features to make porting easier.
