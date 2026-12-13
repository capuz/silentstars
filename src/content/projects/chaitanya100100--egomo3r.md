---
repo: "chaitanya100100/EgoMo3R"
name: "EgoMo3R"
description: "Code for EgoMo3R (NeurIPS 2026)"
readmeQualityOk: true
url: "https://github.com/chaitanya100100/EgoMo3R"
homepage: "https://chaitanya100100.github.io/EgoMo3R/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 34
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-04T09:41:09Z"
lastCommitAt: "2026-12-13T19:18:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 12
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/323e4501b118fd5699ad0799cad756978204f8c141cc020333e6e51dc9a9dff5/chaitanya100100/EgoMo3R"
---

# EgoMo3R: Joint Egocentric Motion and Scene Reconstruction

Chaitanya Patel, Yusuke Kato, Rin Takahira, Kazuki Kozuka, Juan Carlos Niebles, Ehsan Adeli

## NeurIPS 2026

---

EgoMo3R reconstructs both the 3D scene and the camera wearer's 3D body motion from a single egocentric
video, in one shared world frame. This repository is the public code for the paper, and it reproduces
the results on the example sequences bundled in `assets/`, so no dataset download is needed to get started.

## Setup

### 1. Environment

```bash
git clone https://github.com/chaitanya100100/EgoMo3R.git
cd EgoMo3R
conda create -n egomo3r python=3.10 -y && conda activate egomo3r
```

Then install PyTorch for your CUDA version from [pytorch.org](https://pytorch.org), including
**torchvision** (EgoMo3R uses its RAFT optical flow).

### 2. Motion prior

The body prior is a conditional motion diffusion model that lives in its own repository,
[chaitanya100100/motion_diffusion](https://github.com/chaitanya100100/motion_diffusion). EgoMo3R
uses it as the `modiff` package:
