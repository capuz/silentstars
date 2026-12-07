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
languagePcts: [79, 21]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-01T05:50:34Z"
lastCommitAt: "2026-12-07T12:30:32Z"
lastReleaseAt: "2026-12-07T12:31:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 31
maintainers: ["buzhiqiandehua-del"]
openGraphImageUrl: "https://opengraph.githubassets.com/78b101af4d3141e2099c4b3abcc8af6dda2a395d6f07465dce7d1c4ab88fc8e3/buzhiqiandehua-del/sts2-ai-teammate"
---

# AiTeammate v1.1.6 — Slay the Spire 2 Local and Online 2P/4P AI Teammate System

[English](#english) | [Chinese](#中文)

---

## Chinese Introduction

**AiTeammate** is a **2P / 4P multiplayer cooperative AI teammate system** for Slay the Spire 2. It supports local single-machine two-player and four-player split-screen play, as well as online multiplayer assistance.

### v1.1.6 Refinement Update (Sea Glass integration with AlphaDefect + in-combat incremental block fix & board-clear leftover energy penalty exemption)
1. **Optional card-addition grids such as "Sea Glass" integrated with AlphaDefect macro card selection (#5.278)**:
   - When AlphaDefect weights are installed, `CardSelectFromSimpleGridForRewardsPatch` prioritizes sending the 15 cross-class Sea Glass candidate cards together with `Skip` into `AlphaDefectMacroEngine.EvaluateCardRewardOptions` for inference. It selects core cross-class cards by `logit(card) > logit(Skip) + margin` (maximum 3 cards; if no card exceeds `Skip`, it takes 0 cards and skips). When weights are not installed, it automatically falls back to a dynamic high-score threshold strategy.
2.
