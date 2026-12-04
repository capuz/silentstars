---
repo: "martinez-hub/mushin"
name: "mushin"
description: "Boilerplate-free, reproducible ML experiment workflows: run a sweep, get a labeled xarray dataset back."
readmeQualityOk: true
url: "https://github.com/martinez-hub/mushin"
homepage: "https://martinez-hub.github.io/mushin/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["benchmarking", "experiment-management", "hydra", "hydra-zen", "machine-learning", "python", "pytorch", "pytorch-lightning", "reproducibility", "research"]
stars: 5
forks: 0
openIssues: 9
closedIssues: 50
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-22T13:10:54Z"
lastCommitAt: "2026-12-04T04:40:56Z"
lastReleaseAt: "2026-07-20T20:10:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 57
maintainers: ["martinez-hub", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad573037532b76429bebf11685f595688c388c5d2d829c9bfa074dac0ed82ed5/martinez-hub/mushin"
discussionCount: 0
---

a framework-agnostic sweep engine built on
  with first-class <a href="https://lightning.ai/">PyTorch Lightning</a> integration.

Decorate an experiment, sweep over parameters, and get the results back as a
labeled `xarray.Dataset`, not rows in a dashboard you have to export.

- **Boilerplate-free:** one decorator, no subclassing, no callbacks. Results come
  back as a labeled dataset you can slice and plot.
- **Reproducible:** every run captures its config + provenance, sweeps resume
  durably after a hard kill or cluster preemption, and auto-tuning pins a
  hardware-independent effective batch size.
- **Scalable:** the *same* task runs in-process, across cores, or on a multi-node
  SLURM cluster (validated on real GPU hardware); change only the launcher.
- **Framework-agnostic:** your task just returns a `dict`, so scikit-learn,
  XGBoost, or any Python model works, not only PyTorch.
