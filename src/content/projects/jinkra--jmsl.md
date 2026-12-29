---
repo: "Jinkra/JMSL"
name: "JMSL"
description: "JMSL: One-click Minecraft proxy & server cluster launcher"
originalDescription: "JMSL: One-click Minecraft proxy & server cluster launcher"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Jinkra/JMSL"
language: "PowerShell"
languages: ["PowerShell", "Java"]
languagePcts: [40, 34]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-22T08:53:35Z"
lastCommitAt: "2026-12-29T08:04:15Z"
lastReleaseAt: "2026-12-29T05:43:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 27
maintainers: ["Jinkra"]
openGraphImageUrl: "https://opengraph.githubassets.com/eff3cabbbcc9d8528a689fc0f9d32a1645d1e7cefffc075f6838cd2ab7621850/Jinkra/JMSL"
---

JMSL is a Minecraft server cluster deployer for Windows. It sets up a Velocity proxy for you, assigns ports, connects cross-version and Bedrock players, and then starts everything in order. Afterwards, start/stop, memory, scheduled opening, and remote management are also handled through it.

## Quick Start

**You need**: 64-bit Windows 10, 11, or Windows Server, with an internet connection. The core and Java are downloaded automatically, so you don't have to find them yourself.

1. Download `JMSL-版本号.zip` from [Releases](https://github.com/Jinkra/JMSL/releases/latest), **extract it completely**, and don't run it directly from inside the archive.

   ```text
   JMSL/
   ├─ JMSL.exe                     ← 双击这个
   ├─ start-all.bat                ← 备用入口，exe 被杀毒软件拦下时用
   ├─ deploy/
   ├─ console/
   └─ servers/                     ← 子服都在这里
   ```

2. Double-click `JMSL.exe`, click "New Server", and choose the purpose, core, and game version.
3. After confirming, click "Create and Start". It will then complete the [one-click deployment](#一键部署), and if Java 25 is missing, it will show one administrator authorization prompt to install it.
