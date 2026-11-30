---
repo: "MToToo/SeqMG-RPI"
name: "SeqMG-RPI"
description: "SeqMG-RPI is an RNA-protein interaction prediction network based on RNA and protein sequences."
readmeQualityOk: true
url: "https://github.com/MToToo/SeqMG-RPI"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-12-26T09:00:08Z"
lastCommitAt: "2026-11-30T12:40:24Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 40
maintainers: ["MToToo"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c17cbb45283d5776732e6a98aa299bfbc5e8fd18387fb07af124aed2ae312e2/MToToo/SeqMG-RPI"
---

# SeqMG-RPI: RNA-Protein Interaction Prediction Network

## 1. Introduction

SeqMG-RPI is an RNA-protein interaction prediction network based on RNA and protein sequences.

## 2. Operating System

SeqMG-RPI was developed on a Linux environment with CUDA 11.8.

Hardware: Two NVIDIA GeForce RTX 4090（24G）

## 3. Environment Setup

### Create and activate the environment

```bash
conda create -n seqmg python=3.8  # Create environment
conda activate seqmg  # Activate environment
```

### Install ESM-2 Model

Download the ESM-2 model and follow the [official tutorial](https://github.com/facebookresearch/esm) for installation.

```bash
pip install fair-esm  # latest release OR
pip install git+https://github.com/facebookresearch/esm.git  # bleeding edge, current repo main branch
```

The ESM-2 model used in this project is `esm2_t33_650M_UR50D`. This model will be automatically downloaded during the first run of the code. If the download fails, please follow the [ESM-2 official tutorial](https://github.com/facebookresearch/esm) for manual download.
