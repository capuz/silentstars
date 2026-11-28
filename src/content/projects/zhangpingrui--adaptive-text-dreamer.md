---
repo: "zhangpingrui/Adaptive-Text-Dreamer"
name: "Adaptive-Text-Dreamer"
description: "[CVPR 2026] Cross from Left to Right Brain: Adaptive Text Dreamer for Vision-and-Language Navigation"
readmeQualityOk: true
url: "https://github.com/zhangpingrui/Adaptive-Text-Dreamer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-05-27T06:14:06Z"
lastCommitAt: "2026-11-28T12:05:48Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/57af441e35204b96e818c9dd355e40eb4f1127c933b5fcfc0f506b96bf637c26/zhangpingrui/Adaptive-Text-Dreamer"
---

# Cross from Left to Right Brain: Adaptive Text Dreamer for Vision-and-Language Navigation

**CVPR 2026**

Pingrui Zhang, Yifei Su, Pengyuan Wu, Dong An, Li Zhang, Zhigang Wang, Dong Wang, and Bin Zhao

[Paper (arXiv)](https://arxiv.org/abs/2505.20897) · [CVPR supplementary material](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Zhang_Cross_from_Left_CVPR_2026_supplemental.pdf)

Adaptive Text Dreamer (ATD) combines state estimation and imagination to guide a graph-based navigation policy. During navigation, a state-guided cross-attention module uses the state-estimation latents to refine the imagination latents before the policy selects its next viewpoint.

This release provides **Stage 2 policy training on Room-to-Room (R2R) in Matterport3D**. Training starts from two pretrained Stage 1 branches and uses the Flan-T5 encoders with precomputed EVA-CLIP-g patch features.

## Installation

Use a Linux machine with a CUDA GPU that supports bfloat16. The setup follows [NavGPT-2](https://github.com/GengzeZhou/NavGPT-2).
