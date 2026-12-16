---
repo: "shenhm516/UniLGL"
name: "UniLGL"
description: "[T-RO 26] Learning Uniform Place Recognition for FOV-limited/Panoramic LiDAR Global Localization"
readmeQualityOk: true
url: "https://github.com/shenhm516/UniLGL"
language: "Python"
languages: ["Python"]
languagePcts: [79]
stars: 69
forks: 5
openIssues: 1
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2025-07-30T06:46:59Z"
lastCommitAt: "2026-12-16T14:44:20Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 24
maintainers: ["shenhm516"]
openGraphImageUrl: "https://opengraph.githubassets.com/89d411657088cbef9dc571c1691d1b7ce471c4c68fad21460ef1c2de08e72c6f/shenhm516/UniLGL"
---

# UniLGL: Learning Uniform Place Recognition for FOV-limited/Panoramic LiDAR Global Localization

## Quick Start
The project was tested with Ubuntu 20.04 and Jetson Orin NX. We assume that you have already installed the necessary dependencies such as CUDA, ROS, and Conda.

**1. Clone the Code**
```
git clone https://github.com/shenhm516/UniLGL.git
```

**2. Create Virtual Environment**
```
conda create --name unilgl python=3.12
conda activate unilgl
pip install torch==2.9.1 torchvision==0.24.1 torchaudio==2.9.1 --index-url https://download.pytorch.org/whl/cu128
conda install -c pytorch -c nvidia -c conda-forge faiss-gpu=1.13.0
conda install -c conda-forge opencv
pip install matplotlib laspy lazrs scipy shapely tqdm h5py scikit-learn tensorboardX
#Install Patchwork++ in the conda environment. It is introduced to fit the ground plane when the LiDAR is not horizontally mounted (disabled by default).
git clone https://github.com/url-kaist/patchwork-plusplus.git 
cd patchwork-plusplus #Patchwork++ can be placed in any directory you prefer.
make pyinstall
```
