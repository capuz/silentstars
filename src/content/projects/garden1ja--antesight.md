---
repo: "Garden1ja/Antesight"
name: "Antesight"
description: "Reinforcement learning model and mod for Balatro (Blue Deck, Gold Stake) | Reinforcement learning model and game mod for Balatro (Blue Deck · Gold Stake)"
originalDescription: "Reinforcement learning model and mod for Balatro (Blue Deck, Gold Stake) | 面向《小丑牌》蓝色牌组·金注的强化学习模型与游戏模组"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Garden1ja/Antesight"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [63, 30]
topics: ["balatro", "balatro-mod", "game-ai", "reinforcement-learning"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-28T16:04:31Z"
lastCommitAt: "2026-12-29T10:17:56Z"
lastReleaseAt: "2026-12-29T10:28:34Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["Garden1ja"]
openGraphImageUrl: "https://opengraph.githubassets.com/f81e87f5c671a2a98309c0e8ce0df7b197b960795667b0939dd8a86e5c973fc5/Garden1ja/Antesight"
---

# Antesight

[English](https://github.com/Garden1ja/Antesight/blob/HEAD/README_EN.md)

Antesight is a reinforcement learning model for Balatro, trained for the Blue Deck · Gold Stake. The model was trained from scratch in a simulator. It did not use human game data, and it did not use weights or game data from other Balatro models.

This project provides a game mod that can be installed directly. It supports real-time decision suggestions and automated play. It runs on Windows and requires neither a Python installation nor a discrete graphics card.

## Main Results

**223-win streak**: Blue Deck · Gold Stake, no save reloading (NoSL), with seeds pre-screened. For how this was achieved, see [below](#223-连胜的取得方式).

| Search mode | Win rate | Games tested | Longest streak | Time per step |
|---|---:|---:|---:|---|
| No search | **85.5%** | 131,072 | 61 | Instant |
| Search at critical moments | **91.9%** | 8,192 | 86 | Searches only when the outcome is undecided; about 2 seconds on average when searching |
| Search throughout | **95.9%** | 4,096 | 99 | About 1–4 seconds on average |
| Deep search | **97.4%** | 1,024 | 144 | 1–2 minutes on average, up to about 7 minutes |
