---
repo: "Littleor/RUA-Leaderboards"
name: "RUA-Leaderboards"
description: "RUA Leaderboards: Leaderboard of Robot-use Agents (RUA), judged sample by sample: per-sample results, agent traces and 3D replays."
readmeQualityOk: true
url: "https://github.com/Littleor/RUA-Leaderboards"
homepage: "https://leaderboard.ieai.cc/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["embodied-ai", "leaderboard", "robot-learning", "robot-use-agents", "robotics", "libero-benchmark", "rua"]
stars: 31
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2026-12-23T10:45:40Z"
lastCommitAt: "2026-12-28T13:54:54Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 40
maintainers: ["Littleor", "RuiyangSi", "WZDTHU"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd441cbec3d5f9c2c954406997389a96937f775b01f74c7af9964d311da802a3/Littleor/RUA-Leaderboards"
---

### Robot-use Agents (RUA), judged sample by sample

**RUA Leaderboard** compares robot-use agents (RUAs): vision-language models that operate a robot through actions, code or tool calls. It covers **[LIBERO](#libero)**, **[RoboDojo](#robodojo)**, **[RoboLab-120](#robolab-120)** and **[RoboDojo Real-time](#robodojo-real-time)**, where the world goes on while the agent thinks. This repository records **which samples each agent passed**; the [website](https://leaderboard.ieai.cc/) opens the rollouts behind them.

- **Score any subset.** [Average the samples a paper used](#score-a-subset), without re-running anything.
- **Read every turn.** What the agent was told, what it wrote back and what the robot then did.
- **Replay it in 3D.** Rollouts play back from the simulator's states, at any step and from any angle.
