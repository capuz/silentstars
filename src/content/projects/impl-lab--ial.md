---
repo: "IMPL-Lab/IAL"
name: "IAL"
description: "[ICML2025] Official Code for IAL (Multi-modal 3D Panoptic Segmentation Model)"
readmeQualityOk: true
url: "https://github.com/IMPL-Lab/IAL"
homepage: "https://proceedings.mlr.press/v267/pan25c.html"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["3dsegmentation", "computer-vision", "icml-2025", "image-processing", "lidar-point-cloud", "multi-modal-learning", "panoptic-segmentation"]
stars: 33
forks: 7
openIssues: 1
closedIssues: 5
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-05-08T08:08:05Z"
lastCommitAt: "2026-12-22T08:52:45Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 34
maintainers: ["pynsigrid"]
openGraphImageUrl: "https://opengraph.githubassets.com/adc2522793e358a6fdc0aef6610ccc56266c866d38f124b2b0a6bc6542aa68ae/IMPL-Lab/IAL"
---

# PanDA: Unsupervised Domain Adaptation for Multimodal 3D Panoptic Segmentation in Autonomous Driving

The first study on Unsupervised Domain Adaptation (UDA) for multimodal 3D panoptic segmentation (mm-3DPS).

## Framework Diagram

The architecture overview of our PanDA framework. Our model follows a teacher–student paradigm for UDA in multimodal 3D panoptic segmentation. On the labeled source domain (green block), Asymmetric Multi-modal Drop (AMD) selectively removes instance-interior and boundary regions from either the LiDAR or image modality. This encourages cross-modal recovery and improves robustness to modality imbalance and domain shifts. On the unlabeled target domain (purple block), Dual-Expert Pseudo-Label Refinement (DualRefine) leverages 3D geometric constraints to refine masks and exploits 2D semantic knowledge to correct category predictions.
## Preparation

Follow IAL for the [Conda environment](https://github.com/IMPL-Lab/IAL#environments), [nuScenes data preparation](https://github.com/IMPL-Lab/IAL#data-structure) and [Grounded SAM 2D proposals](https://github.com/IMPL-Lab/IAL#2d-proposal-generation). PanDA also uses `albumentations==1.4.18`.
