---
repo: "emoPointer/supermimic_manipulation"
name: "supermimic_manipulation"
description: "SuperMimic world-model policy optimization for state-based robot manipulation in mjlab"
readmeQualityOk: true
url: "https://github.com/emoPointer/supermimic_manipulation"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 143
forks: 9
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-25T19:27:21Z"
lastCommitAt: "2026-12-16T14:47:30Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 30
maintainers: ["emoPointer"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e80dcd79bb27eb9ce2f86607c453b02533cf859426a8b3b095004e95bae4422/emoPointer/supermimic_manipulation"
---

# SuperMimic for Robot Manipulation

English · [简体中文](https://github.com/emoPointer/supermimic_manipulation/blob/HEAD/README.zh-CN.md)

State-based manipulation policies (20 Hz, no camera input) in [mjlab](https://github.com/mujocolab/mjlab) (MuJoCo Warp). This repository adapts [SuperMimic](https://arxiv.org/abs/2610.28480) (policy optimization through a learned differentiable world model) with [OmniReset](https://arxiv.org/abs/2603.15789)-style expert reset curricula across 12 manipulation tasks, evaluated under native FP64 joint impedance control.

Each clip shows three deterministic `full_task` episodes from the fixed home pose on distinct layout seeds (2× speed, 0 hard stops; camera is for display only).

## Approach

SuperMimic was introduced for humanoid motion tracking, where dense step-wise tracking rewards are available everywhere. Robotic manipulation differs sharply: the decisive reward is a sparse, contact-dependent success test (object supported, released and at rest for 0.5 s), and complete tasks are far longer than the 16-step imagination horizon. Our adaptation has four components:
