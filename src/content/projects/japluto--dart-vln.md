---
repo: "Japluto/DART-VLN"
name: "DART-VLN"
description: "Test-Time Memory Decay and Anti-Loop Regularization for Discrete Vision-Language Navigation"
readmeQualityOk: true
url: "https://github.com/Japluto/DART-VLN"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-27T11:02:37Z"
lastCommitAt: "2026-12-17T11:25:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 20
maintainers: ["Japluto"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eac5f55d015ea688f3b7538cf954dbb825a92ea41f80f99f3759c517413714c/Japluto/DART-VLN"
---

# DART-VLN: Test-Time Memory Decay and Anti-Loop Regularization for Discrete Vision-Language Navigation

**Shaoheng Zhang**, **Zhichen Li**, **Guangfu Ma**, and **Jie Mei**

Harbin Institute of Technology, Shenzhen, Guangdong, China

> **Accepted by the 2026 IEEE International Conference on Systems, Man, and Cybernetics (IEEE SMC 2026).**

This repository contains the official implementation of **DART-VLN**, a training-free test-time control framework for memory-based discrete vision-language navigation (VLN). DART-VLN is instantiated on a frozen [GridMM](https://github.com/MrZihan/GridMM) navigator and improves inference behavior without retraining, architectural changes, or additional learnable parameters.

## Overview

Memory-based VLN agents can suffer from two recurring inference-time failures: stale historical evidence during memory readout and inefficient local backtracking during action selection. DART-VLN addresses them with two complementary modules:
