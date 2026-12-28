---
repo: "ahmedsamirio/Estimation-ReinforcementLearning"
name: "Estimation-ReinforcementLearning"
description: "An environment for training reinforcement learning agents on Estimation card game."
readmeQualityOk: true
url: "https://github.com/ahmedsamirio/Estimation-ReinforcementLearning"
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
createdAt: "2019-03-03T07:15:29Z"
lastCommitAt: "2026-12-28T12:12:41Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 79
undervaluedScore: 43
maintainers: ["claude", "ahmedsamirio"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/173543191/9c4e1873-a88e-47a6-898f-c2a6f555f206"
---

# Estimation-ReinforcementLearning

A rules engine and self-play environment for the Estimation card game, on the way to a web app where people play against an RL model that keeps learning.

## v2 engine (`estimation/`)
- Full 18-hand games: Dash Calls, an ascending auction with a minimum of 4, calling with With and Risk up to Triple, the five speed hands with Super Calls, and Sa'aydeh. See [RULES.md](https://github.com/ahmedsamirio/Estimation-ReinforcementLearning/blob/HEAD/RULES.md).
- One flat action space of 118 actions with a legal-action mask at every step, so agents can't make illegal moves.
- Observations from each seat's own point of view, with no hidden cards leaked.
- Baseline bots (`RandomBot`, `HeuristicBot`) and an arena that scores players over fixed deals and all seat rotations.
- Pure Python plus numpy, about 2,000 hands a second on one CPU core with the heuristic bot.
- A batched self-play training environment (`SelfPlayVecEnv`) for masked PPO, with bots and past policy versions usable in any seat, and a PettingZoo AEC version. See [docs/ENV.md](https://github.com/ahmedsamirio/Estimation-ReinforcementLearning/blob/HEAD/docs/ENV.md).
