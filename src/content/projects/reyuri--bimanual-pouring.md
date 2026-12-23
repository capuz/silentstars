---
repo: "reyuri/bimanual-pouring"
name: "bimanual-pouring"
description: "Real-world bimanual pouring with multi-view visual servoing, 150 robot demonstrations, π0.5 LoRA fine-tuning and closed-loop control on Jetson Thor."
originalDescription: "Real-world bimanual pouring with multi-view visual servoing, 150 robot demonstrations, π0.5 LoRA fine-tuning and closed-loop control on Jetson Thor."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/reyuri/bimanual-pouring"
homepage: "https://huggingface.co/datasets/reyqiao/dual-arm-pouring-150"
language: "Python"
languages: ["Python"]
languagePcts: [76]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-19T08:43:32Z"
lastCommitAt: "2026-12-23T10:40:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 27
maintainers: ["reyuri"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd51c7ea2556b820a057708dfb98f07d5960d1877a7034f5c321058afb88baa9/reyuri/bimanual-pouring"
---

[English](https://github.com/reyuri/bimanual-pouring/blob/HEAD/README.en.md) · [Interactive telemetry](https://reyuri.github.io/bimanual-pouring/#servo) · [Dataset](https://huggingface.co/datasets/reyqiao/dual-arm-pouring-150) · [Evidence and reproduction boundaries](https://github.com/reyuri/bimanual-pouring/blob/HEAD/results/README.md)

**Bimanual pouring closed-loop real-robot system based on multi-view visual perception and π0.5**

Uses the **ZDL 14-DOF dual-arm** robot to grasp two milk tea cups and perform bidirectional pouring. Each arm has 7 axes, plus two grippers, for 16 control dimensions in total. The platform uses an RK3588 DDS main control board and three RealSense cameras: a D455 on the head and a D405 on each wrist. Paper balls inside the cups simulate liquid.

A visual controller automatically collects **150 real-robot demonstrations**, performs π0.5 LoRA fine-tuning on a single A100, then deploys the model to Jetson Thor and runs closed-loop tests on the dual-arm real robot.
