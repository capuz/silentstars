---
repo: "robovif/robovif"
name: "robovif"
description: "Official benchmark and evaluation suite for the paper RoboVIF: Do Robots Follow What They Are Shown? https://arxiv.org/abs/2612.35352"
readmeQualityOk: true
url: "https://github.com/robovif/robovif"
homepage: "https://robovif.github.io"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["benchmark", "embodied-ai", "imitation-learning", "lerobot", "mujoco", "robot-manipulation", "robotics", "visual-instruction-following"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 0
recentReleases: 0
createdAt: "2026-12-10T16:37:04Z"
lastCommitAt: "2026-12-22T12:59:00Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 13
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/473a913473479ba9e37cc80c3ebb567f2cf8c913f190b760d101373938d6f5cd/robovif/robovif"
---

Yuyang Liu*, Xueguang Lyu*, Yang Gao†

  If you find <b>RoboVIF</b> useful, please consider giving it a ⭐ — it helps others find it!

## About

This is the official benchmark and evaluation suite (`vifbench`) for **RoboVIF** — 22 robotic manipulation families (14 Result, 8 Process) and 40,501 LeRobot v3.0 demonstrations in MuJoCo. See the [project page](https://robovif.github.io) for visual task tours and paper results.

Each test case fixes one execution scene and pairs it with conflicting video demonstrations filmed in different scenes (3 siblings in 21 families, 2 in `jump_start/basic`) across `heldout_scene`, `heldout_mission`, and `unseen_combination`. Policies condition on an observation-only 224 × 224 RGB clip, observe 224 × 224 front-camera RGB and 24-D proprioception at 20 Hz, and output 7-D action chunks.
