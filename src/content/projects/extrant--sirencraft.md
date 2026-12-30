---
repo: "extrant/SirenCraft"
name: "SirenCraft"
description: "Production solver and Dalamud plugin for Final Fantasy XIV: real-time solving for normal, collectable, leveling, and high-difficulty recipes"
originalDescription: "最终幻想14 生产求解器和 Dalamud 插件：普通、收藏品、练级、高难配方实时求解"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/extrant/SirenCraft"
language: "C#"
languages: ["C#"]
languagePcts: [87]
stars: 16
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-29T10:40:05Z"
lastCommitAt: "2026-12-30T10:59:56Z"
lastReleaseAt: "2026-12-30T05:52:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 72
undervaluedScore: 18
maintainers: ["extrant"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7bf144872bee0e7638151850d402d9b232f292340ebff56a1d0d8227ed700e4/extrant/SirenCraft"
---

A production solver for Final Fantasy XIV. Each time you press a skill, it looks at the current ball color and remaining resources and recalculates the next step. Normal, collectable, leveling, and high-difficulty recipes all use the same engine.

The repository contains the solver core, a Dalamud plugin for the CN server, a standalone version that works without Dalamud (卫月) installed, an offline-capable simulator, and all the code used for training and evaluation.

## Results

Problems and judging both use icexiv's simulated benchmark [craft-solver-bench](https://github.com/icexiv/craft-solver-bench): 56 recipes, from 2.0 to 7.55, 19 of which are high-difficulty. Every solver faces the exact same ball colors and random numbers.

| | All 56 recipes | High-difficulty 19 recipes | High-difficulty think time per step |
|---|---|---|---|
| **SirenCraft** | **98.3%** | **97.9%** | 1 ms |
| SirenCraft, looking one layer deeper | 98.3% | 97.7% | 12 ms |
| icexiv top tier, as published by the author | 98.0% | 95.8% | |
| icexiv top tier, re-run on our machine | 97.8% | 95.4% | 43 ms |
