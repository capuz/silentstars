---
repo: "WDSLab/FEATHer"
name: "FEATHer"
description: "FEATHer: lightweight models for long-horizon multivariate time series forecasting (v1, v2)"
readmeQualityOk: true
url: "https://github.com/WDSLab/FEATHer"
language: "Python"
languages: ["Python", "C"]
languagePcts: [64, 35]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-01-16T14:08:23Z"
lastCommitAt: "2026-12-01T11:58:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 33
maintainers: ["ijaehun"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba2044de7f837224bde3874e07d16f93182136b7ae37067a3b5b32b7fa0bcd52/WDSLab/FEATHer"
---

# FEATHer

FEATHer is a family of lightweight models for long-horizon multivariate time series forecasting under tight memory
budgets. Each version has its own folder, paper, and instructions.

| Version | Folder | Paper | Scope |
|---|---|---|---|
| v1 | [`v1/`](https://github.com/WDSLab/FEATHer/blob/HEAD/v1/) | Preprint: *FEATHer: Fourier-Efficient Adaptive Temporal Hierarchy Forecaster for Time-Series Forecasting*, [arXiv:2601.11350](https://arxiv.org/abs/2601.11350) | The first FEATHer model, evaluated on standard benchmarks |
| v2 | [`v2/`](https://github.com/WDSLab/FEATHer/blob/HEAD/v2/) | *FEATHer: Lightweight long-horizon forecasting on microcontrollers for manufacturing systems* (in preparation) | Forecasting on a microcontroller: six industrial datasets, size-budgeted comparison with lightweight models, C ports measured on STM32 boards |

Author: Jaehoon Lee ([@ijaehun](https://github.com/ijaehun)) · questions via GitHub Issues

## Version history

Both versions split the input into frequency bands, weight the bands with a gate computed from the input spectrum,
and forecast with a SparseTSF-style head. v2 changes the following parts of v1.
