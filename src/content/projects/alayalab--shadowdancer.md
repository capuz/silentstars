---
repo: "AlayaLab/ShadowDancer"
name: "ShadowDancer"
description: "Code release for https://shadowdancer-1.github.io/"
readmeQualityOk: true
url: "https://github.com/AlayaLab/ShadowDancer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 142
forks: 0
openIssues: 1
closedIssues: 0
watchers: 8
contributors: 2
recentReleases: 0
createdAt: "2026-07-31T04:44:49Z"
lastCommitAt: "2026-12-17T11:23:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 45
undervaluedScore: 1
maintainers: ["jin-cao-tma"]
openGraphImageUrl: "https://opengraph.githubassets.com/68d14eee30889c0a6432c4f4befee53d476393ba7f813e0c3ffc67e860645cfc/AlayaLab/ShadowDancer"
---

> #### [ShadowDancer: Teaching Video World Models Any Action by Learning Unified Dynamics Representations from a Video and Its Shadow](https://arxiv.org/abs/2607.28362)
>
> ##### [Jin Cao](https://jin-cao-tma.github.io/), Zian Meng, [Kaipeng Zhang](https://kpzhang93.github.io/)&dagger;  (&dagger; corresponding author)

ShadowDancer gives video world models **any-action, frame-level control** across diverse embodiments (human motion, first-person & third-person gaming, and robotics) by learning a unified Latent Action Model (Stage 1) and conditioning a bidirectional video world model on the extracted frame-level latent actions (Stage 2).

This repository releases the **480×720 bidirectional ShadowDancer** training & inference codebase, pretrained weights, and ready-to-run multi-embodiment examples.

---

## Installation

```bash
conda create -n shadowdancer python=3.10 -y
conda activate shadowdancer
pip install -r requirements.txt
```

> **Note:** `flash-attn` (optional, recommended for faster attention) and `ffmpeg` (for H.264 video saving) should be available in your environment.

---
