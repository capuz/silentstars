---
repo: "snskysk/GeoProg3D"
name: "GeoProg3D"
description: "[ICCV 2025] GeoProg3D: Compositional Visual Reasoning for City-Scale 3D Language Fields"
readmeQualityOk: true
url: "https://github.com/snskysk/GeoProg3D"
homepage: "https://snskysk.github.io/GeoProg3D/"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 20
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-26T11:43:11Z"
lastCommitAt: "2026-12-16T02:13:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 25
maintainers: ["snskysk"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f69df8722ecf7e8839aa5c00938df6e105469cd3d403982fc1bd1ece182565b/snskysk/GeoProg3D"
---

# [ICCV 2025] 🌍 GeoProg3D: Compositional Visual Reasoning for City-Scale 3D Language Fields 


**🌐 Project page: https://snskysk.github.io/GeoProg3D/**










## 🏙️ GeoProg3D Framework

This repository contains the official implementation of the paper _"GeoProg3D: Compositional Visual Reasoning for City-Scale 3D Language Fields"_. 

- 📂 `geoprog3d`: This directory contains the main implementation of the Geographical Vision APIs (GV-APIs).

- 📂 `LoG`: This directory contains the code for 3D Gaussians.

- 📂 `LangSplat`: This directory contains the code for querying the 3D language field using open vocabulary queries.


### ⚙️ Installation


1. Follow the following steps to set up the environment.  You also need to install [LangSplat](https://github.com/minghanqin/LangSplat), [LoG](https://github.com/zju3dv/LoG) and [GroundingDINO](https://github.com/IDEA-Research/GroundingDINO).

  ```shell
cd ./geoprog3d/
conda env create -f environment.yaml
source activate geoprog3d
conda install notebook ipykernel
ipython kernel install --user --name geoprog3d
```


2.
