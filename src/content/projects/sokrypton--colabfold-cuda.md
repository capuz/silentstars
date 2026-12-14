---
repo: "sokrypton/colabfold-cuda"
name: "colabfold-cuda"
description: "LocalFold's native CUDA ports (AF2, the AF3 lineage, ESMFold2, BioEmu2, RFD4-Proteina) and their training, standalone"
readmeQualityOk: true
url: "https://github.com/sokrypton/colabfold-cuda"
language: "Cuda"
languages: ["Cuda", "C++"]
languagePcts: [67, 22]
stars: 159
forks: 23
openIssues: 3
closedIssues: 1
watchers: 2
contributors: 11
recentReleases: 0
createdAt: "2026-11-10T21:54:14Z"
lastCommitAt: "2026-12-12T00:49:23Z"
status: "newborn"
tags: []
healthScore: 78
undervaluedScore: 24
maintainers: ["claude", "sokrypton", "kierandidi"]
openGraphImageUrl: "https://opengraph.githubassets.com/061a79a195ff4acb68528229ffc87a1ad327451ff804082b1d3374ae611736d0/sokrypton/colabfold-cuda"
---

# colabfold-cuda

Protein structure prediction on an NVIDIA GPU: AlphaFold 2, AlphaFold 3 and the models built on it, ESMFold2
and BioEmu2, as native CUDA programs. Each model is one command at the top of the checkout (`./cf-af3`, `./cf-af2`,
`./cf-ef2`, ...). You give it a sequence or an AlphaFold 3 job file and it writes a structure with its confidence
scores. It downloads the weights the first time, featurises the input and runs the alignment search if asked, all
in one process. Nothing else needs installing: no Python, no Node, no PyTorch or JAX.

These are the native backends of [LocalFold](https://github.com/sokrypton/localfold), whose web page and Colab
notebook fold through them. This repository also stands alone.

Implementing everything in standalone C++ and CUDA, dropping Python, JAX and PyTorch altogether, grew out of
discussions with [Milot Mirdita](https://github.com/milot-mirdita) and
[Christian Dallago](https://github.com/sacdallago), and we all converged on it. Their own Pallas and CUDA
implementations then set the daily targets this one was pushed against.
