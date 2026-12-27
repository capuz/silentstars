---
repo: "guiq79043/novel2card"
name: "novel2card"
description: "A tool for converting long or short novels into SillyTavern character cards."
originalDescription: "一個用於將長/短篇小說轉換成SillyTraven角色卡的工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/guiq79043/novel2card"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-27T23:27:11Z"
lastCommitAt: "2026-12-27T12:46:47Z"
lastReleaseAt: "2026-05-01T02:29:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 41
maintainers: ["claude", "guiq79043"]
openGraphImageUrl: "https://opengraph.githubassets.com/e70bd095c071df74fab207e7e504f13509965d342f02e1dbfc85ecd2e3472e4d/guiq79043/novel2card"
---

> Feed in novel text, and let AI read it and automatically generate SillyTavern character cards and world books

A note from the author: This was mostly written by Claude. It started because of 《變成血姬的我與腹黑狐娘身體互換》, which is really good but was cancelled midway. Change it however you like. Since the model wrote most of it anyway, I just ask that my name be kept on it.

---

## Features

- Automatically splits the novel → extracts character and worldbuilding data segment by segment → generates a complete `chara_card_v3` character card\
- Automatic alias merging: the model determines that “林夜” and “夜哥” are the same person and merges them into one card\
- World book generation (optional): locations, events, factions, rules, and items are output to separate files by type\
- Resumable: after an interruption, rerunning automatically skips already completed parts\
- If generation fails, a draft card is output, keeping the raw extracted data for manual completion\
- Interactive menu + guided setup from scratch; no need to edit config files manually

---

## Quick Start

### 1. Install

```bash
pip install -r requirements.txt
```
