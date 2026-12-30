---
repo: "zmyybc/AlphaNet"
name: "AlphaNet"
description: "A Local Frame-based Atomistic Potential"
readmeQualityOk: true
url: "https://github.com/zmyybc/AlphaNet"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["machine-learning", "equivariance", "potential-energy-surfaces", "graph", "graph-neural-network", "machine-learning-force-field", "universal-potential"]
stars: 123
forks: 31
openIssues: 0
closedIssues: 9
watchers: 12
contributors: 7
recentReleases: 3
createdAt: "2024-10-22T12:55:12Z"
lastCommitAt: "2026-12-30T11:06:51Z"
lastReleaseAt: "2026-12-30T10:13:32Z"
status: "thriving"
tags: []
healthScore: 81
undervaluedScore: 48
maintainers: ["zmyybc", "codex", "yckbz"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6c59358935774e0d35690f6e64b732ceb82d12a3156463f6b73d4f11424417e/zmyybc/AlphaNet"
discussionCount: 1
---

# AlphaNet

[Paper](https://www.nature.com/articles/s41524-025-01817-w) · [Documentation](https://github.com/zmyybc/AlphaNet/blob/HEAD/docs/README.md) · [Pretrained models](#pretrained-models) · [Zeolite dataset](#zeolite-dataset) · [LAMMPS](https://github.com/zmyybc/AlphaNet/blob/HEAD/mliap_lammps.md) · [Single-GPU acceleration](#single-gpu-acceleration-for-large-systems) · [中文快速上手](https://github.com/zmyybc/AlphaNet/blob/HEAD/docs/quickstart.zh-CN.md)

AlphaNet is a local-frame equivariant interatomic potential. It builds a local frame from atomic environments and uses matrix product state contractions to exchange many-body information. A scalar energy supplies forces and stress through differentiation.

This repository includes the smooth scalar model, training and export tools, ASE and JAX inference, and LAMMPS integration.
