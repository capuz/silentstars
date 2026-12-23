---
repo: "youngseo0526/X-AVDT"
name: "X-AVDT"
description: "[CVPR 2026] X-AVDT: Audio-Visual Cross-Attention for Robust Deepfake Detection"
readmeQualityOk: true
url: "https://github.com/youngseo0526/X-AVDT"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 23
forks: 10
openIssues: 5
closedIssues: 5
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-02-23T15:26:10Z"
lastCommitAt: "2026-12-23T10:44:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 25
maintainers: ["youngseo0526", "sj0414"]
openGraphImageUrl: "https://opengraph.githubassets.com/87b55c495896cf3c8ef297ef1b5c58067cd33133b6ac012a027d49b2b4e922db/youngseo0526/X-AVDT"
---

This repository contains the official implementation of the paper "X-AVDT: Audio-Visual Cross-Attention for Robust Deepfake Detection".

TL;DR : audio-visual cross-attention with diffusion inversion features, a more robust detector against unseen deepfake generators.

## Installation

```bash
conda create -n x-avdt python=3.10 -y
conda activate x-avdt
pip install -r requirements.txt
```

`ffmpeg` is required for video preprocessing.
## Download Pretrained Models

The Hallo feature extraction uses the original [Hallo](https://github.com/fudan-generative-vision/hallo#%EF%B8%8F%EF%B8%8F-usage) repository. Pretrained weights are placed under `hallo/pretrained_models`. 
```text
hallo/pretrained_models/
```

The easiest setup is to clone the official pretrained model bundle from Hugging Face:

```bash
cd hallo
git lfs install
git clone https://huggingface.co/fudan-generative-ai/hallo pretrained_models
cd ..
```

If downloading files manually, organize them as follows:
