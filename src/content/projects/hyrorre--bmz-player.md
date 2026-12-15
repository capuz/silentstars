---
repo: "hyrorre/bmz-player"
name: "bmz-player"
description: "Next-Generation BMS Player (beta)"
readmeQualityOk: true
url: "https://github.com/hyrorre/bmz-player"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["game", "music-game", "rhythm-game", "bms", "bmson", "rust", "wgpu"]
stars: 59
forks: 9
openIssues: 20
closedIssues: 72
watchers: 3
contributors: 10
recentReleases: 0
createdAt: "2024-06-23T07:20:56Z"
lastCommitAt: "2026-12-15T22:35:49Z"
lastReleaseAt: "2026-07-17T10:13:18Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 50
maintainers: ["hyrorre"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b3fad84c1becb7f1b185f09e6910de977c544f480675b8237c3d6b43d8183ac/hyrorre/bmz-player"
discussionCount: 5
---

# bmz-player

Next-Generation BMS Player (beta)

Supported OS
- Windows
- macOS
- Linux

Supported Format
- BMS (5K / 7K / 10K / 14K)
- PMS (9K)
- Qwilight / UE-style BMS (4K / 6K / 8K)
- Base 62 BMS (62進数BMS)
- BMSON

Supported Skin
- beatoraja json skin
- beatoraja lua skin
- LR2 csv skin
- Qwilight play skin

Features
- score database migration from LR2 / beatoraja
- auto-adjust (自動判定調整)
- normalizing volume per-chart (譜面ごとの自動音量調整)
- internet ranking ([BMZ IR](https://bmz-player.hyrorre.workers.dev/) / [rianIR](https://rianir.link/) / [BMS-IR](https://bms-ir.org/) / [Bokutachi score and class submission](https://github.com/hyrorre/bmz-player/blob/HEAD/docs/bokutachi.md))
- selectable rule-mode (beatoraja / LR2oraja / DX MODE)
- advanced selectable ln-mode (AUTO(LN) / AUTO(CN) / AUTO(HCN) / FORCE(LN) / FORCE(CN) / FORCE(HCN))
- on-demand preview generation
  - #PREVIEW 定義や preview.wav(.ogg) がない曲のプレビューを再生することができます
- FAST/SLOW 表示ms指定機能
- BMSエディタ連携
  - エディタからbmzを起動してプレビューすることができます。カーソルキーなどでシークも可能。
- 圧縮ファイル(ZIP / RAR / 7z)内の譜面のロードに対応
- Discord Rich Presence
- OBS WebSocket control integration
-…
