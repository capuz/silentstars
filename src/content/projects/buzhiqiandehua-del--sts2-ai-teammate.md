---
repo: "buzhiqiandehua-del/sts2-ai-teammate"
name: "sts2-ai-teammate"
description: "Slay the Spire 2 two-player AI teammate mod"
originalDescription: "Slay the Spire 2 two-player AI teammate mod"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/buzhiqiandehua-del/sts2-ai-teammate"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [75, 25]
stars: 8
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-01T05:50:34Z"
lastCommitAt: "2026-12-14T10:00:18Z"
lastReleaseAt: "2026-12-07T12:31:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 37
maintainers: ["buzhiqiandehua-del"]
openGraphImageUrl: "https://opengraph.githubassets.com/302dd1e657bb5d7fb0fa38990081e50a97f92ab152d3e263669135786603a28c/buzhiqiandehua-del/sts2-ai-teammate"
---

# AiTeammate v1.2.4 — Local and Online 2P/4P AI Teammate System for Slay the Spire 2

[English](#english) | [中文](#中文)

---

## Chinese Introduction

**AiTeammate** is a **2P / 4P multiplayer co-op AI teammate system** for Slay the Spire 2. It supports local split-screen play for 2 or 4 players on one device, as well as online multiplayer assistance.

### v1.2.4 Official Release Update (Online Mixed-Room AI Class Sync + Local Multi-AI Character Selection and Save-Load Cache Fixes)
1. **Fixed “after setting an AI's class in an online mixed room, the run still became all Ironclad”:**
   - Fixed the asynchronous queue delay when adding AI teammates and switching classes in the mixed online lobby, the false UI updates from reading cache, and a race condition at run start. Added a pre-start synchronization barrier in `StartRunLobby.BeginRunForAllPlayers`, and eliminated the tear where the observer's early-exit branch flushed only the slot packet and skipped the class-change packet.
2.
