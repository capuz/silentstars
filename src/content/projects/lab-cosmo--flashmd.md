---
repo: "lab-cosmo/flashmd"
name: "flashmd"
description: "A universal ML model to predict molecular dynamics trajectories with long time steps"
readmeQualityOk: true
url: "https://github.com/lab-cosmo/flashmd"
homepage: "https://papers.nips.cc/paper_files/paper/2025/file/7ffade093764c9a59a777c3cbe346b97-Paper-Conference.pdf"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["graph-neural-networks", "machine-learning", "molecular-dynamics"]
stars: 61
forks: 9
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2025-04-25T07:44:37Z"
lastCommitAt: "2026-12-22T10:36:22Z"
lastReleaseAt: "2026-01-09T20:50:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 42
maintainers: ["zyxwwxyz", "johannes-spies", "Bohaz-111"]
openGraphImageUrl: "https://opengraph.githubassets.com/0138183f1d5c32734c4d3fb14f9e72240acd7882e1c1887fbd56dee2b413e5ef/lab-cosmo/flashmd"
discussionCount: 1
---

FlashMD: universal long-stride molecular dynamics
=================================================

This repository contains custom integrators to run MD trajectories with FlashMD models. These models are
designed to learn and predict molecular dynamics trajectories using long strides, therefore allowing
very large time steps. When using this method, make sure you are aware of its limitations, which are
discussed in [this preprint](http://arxiv.org/abs/2505.19350).

The pre-trained models we make available are trained to reproduce ab-initio MD at the r2SCAN level of theory.

ASE Quickstart (see below for LAMMPS)
-------------------------------------

You can install the package with

```bash
  pip install flashmd
```

After installation, you can run accelerated molecular dynamics as follows:
