---
repo: "sokrypton/colabfold-cuda"
name: "colabfold-cuda"
description: "LocalFold's native CUDA ports (AF2, the AF3 lineage, ESMFold2, BioEmu2, RFD4-Proteina) and their training, standalone"
readmeQualityOk: true
url: "https://github.com/sokrypton/colabfold-cuda"
language: "Cuda"
languages: ["Cuda"]
languagePcts: [71]
stars: 214
forks: 70
openIssues: 9
closedIssues: 8
watchers: 2
contributors: 26
recentReleases: 0
createdAt: "2026-11-10T21:54:14Z"
lastCommitAt: "2026-12-29T05:33:32Z"
status: "newborn"
tags: []
healthScore: 88
undervaluedScore: 26
maintainers: ["sokrypton", "Azuromalachite", "zhencao2006"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d6fa6927c1d531058dbc8a671cae08d218738afbd419c74166cc3c746002e2b/sokrypton/colabfold-cuda"
---

# colabfold-cuda

Protein structure prediction on an NVIDIA GPU: AlphaFold 2, AlphaFold 3 and the models built on it, ESMFold2
and BioEmu2, as native CUDA programs. Each model is one command at the top of the checkout (`./cf-af3`, `./cf-af2`,
`./cf-ef2`, ...). You give it a sequence or an AlphaFold 3 job file and it writes a structure with its confidence
scores. It downloads the weights the first time, featurises the input and runs the alignment search if asked, all
in one process. Nothing else needs installing: no Python, no Node, no PyTorch or JAX.

**[Case studies: structure prediction in C++ and CUDA](https://sokrypton.github.io/colabfold-cuda/)** - how this was
built with coding agents, and how it measures against the original implementations (AlphaFold2, OpenFold3 and the
AlphaFold 3 lineage) on an A100 and a GH200.

These are the native backends of [LocalFold](https://github.com/sokrypton/localfold), whose
[web page](https://localfold.org) and Colab notebook fold through them. This repository also stands alone.

**[Support ColabFold CUDA on Buy Me a Coffee](https://buymeacoffee.com/sokrypton)**.
Contributions help cover GPU time and token credits for the coding agents.
