---
repo: "Koorye/PCD"
name: "PCD"
description: "[ICLR 2026] Official implemetation of the paper \"Policy Contrastive Decoding for Robotic Foundation Models\""
readmeQualityOk: true
url: "https://github.com/Koorye/PCD"
homepage: "https://koorye.github.io/PCD/"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [58, 41]
topics: ["contrastive-decoding", "robotics"]
stars: 29
forks: 3
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-05-15T06:48:57Z"
lastCommitAt: "2026-12-07T10:37:29Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 38
maintainers: ["Koorye"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4d6d90e3e913ef4b8e76d09fc22fc10332e3892fe72f5d7fd6d9970a8ba45cd/Koorye/PCD"
---

**TL;DR:** PCD improves three robot policies on nine simulated and six real-world tasks, with **+108%** real-world success on π₀ and **zero** training.

## News

- **Jan 26, 2026** — PCD is accepted to **ICLR 2026**.
- **Oct 13, 2025** — Updated paper on arXiv.
- **May 20, 2025** — Code released; paper available on arXiv.

## Overview

Generalist robot policies are prone to spurious correlations learned from pre-training trajectories, which hurts their generalization at inference. **Policy Contrastive Decoding (PCD)** redirects a policy toward object-relevant visual evidence by contrasting the action distributions produced from the original and object-masked observations.

PCD is **training-free** and **plug-and-play**: it needs neither fine-tuning nor access to the model weights. It works on both autoregressive policies (OpenVLA) and diffusion-based policies (Octo, π₀).
