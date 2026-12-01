---
repo: "powerlive-io/JLiverTool"
name: "JLiverTool"
description: "Bilibili Danmaku Viewer"
originalDescription: "Bilibili 弹幕机"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/powerlive-io/JLiverTool"
homepage: "https://jlivertool.powerlive.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["bilibili", "danmu", "gpui", "rust"]
stars: 120
forks: 9
openIssues: 3
closedIssues: 22
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2021-09-28T15:42:43Z"
lastCommitAt: "2026-12-01T11:58:13Z"
lastReleaseAt: "2022-02-27T15:09:29Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 37
maintainers: ["Xinrea"]
openGraphImageUrl: "https://opengraph.githubassets.com/92d5865271505f7da1a65921f3e5dfe64fdf45e87ce3a7bb68426780b3498c6b/powerlive-io/JLiverTool"
---

# JLiverTool

> **Note**
>
> Starting from version 3.0.0, this project has been rewritten in Rust and uses the GPUI framework. For the old Electron version, please refer to version [2.4.4](https://github.com/powerlive-io/JLiverTool/releases/tag/2.4.4).

## Usage Instructions

### 1. Main Window (Danmaku Interface)

The main window is divided into three major parts: the top menu bar, the danmaku list, and the bottom status bar.
From left to right, the top menu bar contains:

- Pin on top (置顶)
- Gift window
- Super Chat window (醒目留言)
- Statistics window
- Audience list window
- Settings window

The bottom status bar shows the current live room title and provides a danmaku command input. To send a danmaku, enter regular content and click the send button. If you enter a special command, the corresponding special function will be executed.
Currently supported commands are:
