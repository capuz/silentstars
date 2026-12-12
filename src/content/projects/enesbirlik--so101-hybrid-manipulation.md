---
repo: "enesbirlik/so101-hybrid-manipulation"
name: "so101-hybrid-manipulation"
description: "SO-101 arm: classical planning (MoveIt 2) + learned VLA policy, orchestrated by a Behavior Tree. Open build log."
readmeQualityOk: true
url: "https://github.com/enesbirlik/so101-hybrid-manipulation"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [73, 26]
topics: ["behavior-trees", "lerobot", "moveit2", "robot-arm", "ros2", "ros2-jazzy", "so-101", "vla"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-25T19:28:30Z"
lastCommitAt: "2026-12-12T18:59:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 47
maintainers: ["enesbirlik"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd9a248b4a376fd3b980647344cf7414c9b08a599b80571b5009c6274c5ccbdc/enesbirlik/so101-hybrid-manipulation"
---

# so101-hybrid-manipulation

**Let classical kinematics and MoveIt 2 solve the easy part fast, let a learned policy (VLA) handle the precise part, and let a Behavior Tree orchestrate the two.**

This is a long-running, open build log of an SO-101 arm built from scratch: hardware, ROS 2 integration, perception, and learning. Progress is tracked in [`roadmap.json`](https://github.com/enesbirlik/so101-hybrid-manipulation/blob/HEAD/roadmap.json) and documented step by step in the [devlog](https://github.com/enesbirlik/so101-hybrid-manipulation/blob/HEAD/docs/devlog/).

## Research question

> **When, and under which condition, should control be handed over from a classical planner to a learned policy, and how does that handover affect success rate and task time?**
