---
repo: "aditya-kiev/causal-cir"
name: "causal-cir"
description: "Residual independence regularization for contrastive representation learning."
readmeQualityOk: true
url: "https://github.com/aditya-kiev/causal-cir"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["causal-inference", "contrastive-learning", "machine-learning", "representation-learning"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-09T07:56:38Z"
lastCommitAt: "2026-12-28T12:14:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 34
maintainers: ["aditya-kiev"]
openGraphImageUrl: "https://opengraph.githubassets.com/adcfba7b162ef1069a7e013dfa0c6557237756e6baa7bae200dce605b90e6e13/aditya-kiev/causal-cir"
---

# CIR: residual independence in contrastive learning

CIR adds pairwise Gaussian-kernel HSIC on paired-view residual coordinates to NT-Xent. This repository is an experimental implementation and archival technical note, not evidence of causal identification or downstream improvements. The associated current research direction is theoretical; no valid full experimental results are reported.

## Setup

Use Python 3.10 or later and install the appropriate PyTorch and torchvision builds for your hardware.

```sh
pip install -e ".[dev]"
pytest -q tests/test_hsic.py
```

Waterbirds additionally requires `pip install -e ".[waterbirds]"` and the dataset. The training scripts are research prototypes; no full benchmark run is required to understand the theory.
