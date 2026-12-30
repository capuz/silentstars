---
repo: "Wenzhuo-Liu/AMPF-Net"
name: "AMPF-Net"
description: "Attention-Guided Multimodal Physiological Signal Fusion Network for Driver Cognitive Workload Recognition"
readmeQualityOk: true
url: "https://github.com/Wenzhuo-Liu/AMPF-Net"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 25
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-08T20:58:46Z"
lastCommitAt: "2026-12-30T11:06:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 22
maintainers: ["Wenzhuo-Liu", "dyf-John"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d8522da95d9f6d94fa60c108728eccd9279b9efe339076d66f053c1b8db9136/Wenzhuo-Liu/AMPF-Net"
---

# AMPF-Net: Attention-Guided Multimodal Physiological Signal Fusion Network for Driver Cognitive Workload Recognition

## Introduction

This repository contains the PyTorch implementation of [AMPF-Net](https://arxiv.org/abs/2612.40852), which classifies a driver's cognitive workload as low or high using EEG, ECG, EDA, and gaze.

The Global-Local Spatio-Temporal Feature Extraction Backbone ([GL-STFB](https://github.com/Wenzhuo-Liu/AMPF-Net/blob/HEAD/ampf_net/gl_stfb.py)) extracts features from each signal at multiple time scales. The Round-Robin Cross-Attention Fusion Module ([RCFM](https://github.com/Wenzhuo-Liu/AMPF-Net/blob/HEAD/ampf_net/rcfm.py)) lets each modality attend to the other three before the classifier combines their representations.

## Environment Setup

### System Requirements

- Python 3.12
- CUDA 12.1 (optional, for GPU acceleration)
- 16GB+ RAM (recommended)

### Installation Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/Wenzhuo-Liu/AMPF-Net
   cd AMPF-Net
   ```

2. **Create a virtual environment**

   ```bash
   conda create -n AMPF python=3.12 -y
   conda activate AMPF
   ```

3. **Install dependencies**
