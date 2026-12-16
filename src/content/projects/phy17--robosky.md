---
repo: "phy17/RoboSky"
name: "RoboSky"
description: "Real-time streaming multimodal LLM harness for robotics over frozen VLAs, zero-failure support probes, and analytic contact primitives (inspired by Skydive & Opensky)"
readmeQualityOk: true
url: "https://github.com/phy17/RoboSky"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [63, 36]
topics: ["embodied-ai", "failure-recovery", "llm-agent", "opensky", "qwen4", "robotics", "skydive", "vla"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-12-15T11:25:11Z"
lastCommitAt: "2026-12-16T14:45:27Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["phy17", "wuwangyao134-design", "RayHe42"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7ecf2a09a06f01e2aa01545913226fc2af155fd3e180592772df78cd3179afd/phy17/RoboSky"
---

# RoboSky

**Let a vision-language model operate a robot the way [Opensky](https://github.com/saadkamal/opensky) operates a desktop: by watching a screen and pressing keys.**

[English](https://github.com/phy17/RoboSky/blob/HEAD/README.md) · [简体中文](https://github.com/phy17/RoboSky/blob/HEAD/README_CN.md)

**`gpt-6.1-terra` operates the two X-Trainer arms in Isaac Lab, seeing only this screen** (both clips at 4x):

1. **"Hi" from a shape sketch only**: no marks on the table, no progress and no "done" on the screen. The model chose
   where and how big, handed the cubes its right arm could not reach to the left arm through the middle of the
   table, and said "done" by itself after 14 replies (494 s); the cell's hidden check agreed. This is 1 of 3 runs
   with the sketch (table below).
2. **A tower of 3, knocked over halfway**: when the tower was 2 high, its top cube was pushed off without telling
   the model; it found the cube and finished the tower (3 replies).

[1080p MP4 (152 s, 15 MB)](https://github.com/phy17/RoboSky/blob/HEAD/demo/isaac_Hi_then_tower_gpt61terra_x4_1080p.mp4)
