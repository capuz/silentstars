---
repo: "fxy0413/FSCR-Net"
name: "FSCR-Net"
description: "[IEEE TGRS 2026] Frequency-Spatial Decoupling and BiTemporal Consistency Refinement for Remote Sensing Change Detection"
readmeQualityOk: true
url: "https://github.com/fxy0413/FSCR-Net"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-12-01T00:55:52Z"
lastCommitAt: "2026-12-03T02:53:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["xx2run0711", "fxy0413"]
openGraphImageUrl: "https://opengraph.githubassets.com/d386aa443c3a1544307eff27f951e1f74dc798bb633938fa94133ec0afa44b39/fxy0413/FSCR-Net"
---

Xingyou Fang, Zhiyu Li, Zhirun Zheng, Xuanning Huang, Dekun Lin, Mingjian Fu, Qi Li, Wenxi Liu

---

## Updates

🎉 **Nov. 27, 2026** · Accepted by **IEEE Transactions on Geoscience and Remote Sensing**.

## Overview

**FSCR-Net** uses a weight-shared Siamese ResNet-18 backbone to extract multi-scale features from a bi-temporal image pair. It combines radiometric calibration, bi-temporal consistency refinement, and reliability-guided decoding to detect changes and recover their boundaries.

- **Explicit Frequency-Spatial Decoupling (EFSD)** calibrates spectral amplitudes and reconstructs high-frequency structural priors while preserving the original phase.
- **Bi-Temporal Consistency Refinement (BCR)** compares directional change features in both temporal orders and combines their consistency residual with structural evidence to estimate a spatial inconsistency map.
- **Reliability-Guided Hierarchical Change Reconstruction (RGHCR)** uses structural differences and reliability weights to reconstruct the change map across scales. The reliability-weighted robust loss uses the BCR inconsistency map to weight pixel-level binary cross-entropy.
