---
repo: "qua121/stackchan-simulator"
name: "stackchan-simulator"
description: "Unofficial MuJoCo dynamics simulator for the Stack-chan desktop robot — web dashboard, AI_StackChan2-compatible device emulator, and an on-monitor avatar face."
originalDescription: "Unofficial MuJoCo dynamics simulator for the Stack-chan desktop robot — web dashboard, AI_StackChan2-compatible device emulator, and an on-monitor avatar face."
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/qua121/stackchan-simulator"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["avatar", "digital-twin", "fastapi", "m5stack", "mujoco", "pan-tilt", "python", "robotics", "simulator", "stack-chan"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-28T18:05:24Z"
lastCommitAt: "2026-12-28T07:58:33Z"
lastReleaseAt: "2026-05-28T18:23:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 54
maintainers: ["qua121"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e08f84292251da8b73c2126783f5553e7209ebe6ba7107840f0cc030e67d5ff/qua121/stackchan-simulator"
---

# Stack-chan Dynamics Simulator

A MuJoCo dynamics simulator for the M5Stack desktop robot **Stack-chan** (Stack-chan / ｽﾀｯｸﾁｬﾝ). The 2-DOF (pan/tilt) head model, mass distribution, joint range of motion (ROM), and servo torque/speed limits are based on a physical parameter identification report (an internal document not included in the repository).

> **This project is unofficial.** It is developed independently of, and separately from, the Stack-chan main project and its rights holders.

ｽﾀｯｸﾁｬﾝ is a palm-sized communication robot developed and published by [ししかわ](https://x.com/stack_chan) (Shinya Ishikawa).
Project page: <https://github.com/stack-chan/stack-chan>

Default configuration: **M5Stack CoreS3 + Feetech SCS0009** (standard model, total 187.2 g).

## Setup

You need [uv](https://docs.astral.sh/uv/). Dependency packages are installed into `.venv`.

```sh
git clone https://github.com/qua121/stackchan-simulator.git
cd stackchan-simulator
uv sync
```
