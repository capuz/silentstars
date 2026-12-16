---
repo: "YF-W/SSCU-Net"
name: "SSCU-Net"
description: "Shallow Super Convolution U-shaped Net"
readmeQualityOk: true
url: "https://github.com/YF-W/SSCU-Net"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-10-04T07:44:40Z"
lastCommitAt: "2026-12-16T09:07:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 29
maintainers: ["IamDerrick666"]
openGraphImageUrl: "https://opengraph.githubassets.com/7916f2de0c02249e7734c600f3f8de0f6ce133a947a16643295453852986ea5b/YF-W/SSCU-Net"
---

# SSCU-Net

**Flattened and simplified SSCU-Net: exploring the convolution potential for medical image segmentation**

Yuefei Wang, Yuquan Xu, Xi Yu, Ronghui Feng

*The Journal of Supercomputing*, 2024

## Overview

This repository is the official PyTorch implementation of SSCU-Net (Shallow Super Convolution U-shaped Net), a lightweight network for medical image segmentation built on a flattened, minimalist design. Compared with traditional four-layer U-shaped networks, SSCU-Net has a simplified two-layer structure.

The repository provides the model definitions of SSCU-Net and of the networks compared in the experiments of the paper. Training code is not included.

## Method

The Super Convolution Block (SC-Block) extracts features through five parallel branches to compensate for the insufficient semantic feature extraction of the shallow architecture. The Spatial Convolution Path (SC-Path), Feature Enhanced Downsample (FED) and Feature Resolution Upsample (FRU) facilitate the transfer of critical semantic information between encoding and decoding and across layers.
