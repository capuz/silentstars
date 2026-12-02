---
repo: "jinkwan1115/WhatIfTSF"
name: "WhatIfTSF"
description: "A Benchmark for Evaluating Scenario-Guided Multimodal Time Series Forecasting"
readmeQualityOk: true
url: "https://github.com/jinkwan1115/WhatIfTSF"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-13T08:47:21Z"
lastCommitAt: "2026-12-01T23:57:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 62
undervaluedScore: 38
maintainers: ["jinkwan1115"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecfce3d33bb7ef853f4a1e5a5f8ef433bdc6247413f41949e4740eae3698f873/jinkwan1115/WhatIfTSF"
---

# What If TSF(WIT): A Benchmark for Scenario-Guided Multimodal Time Series Forecasting

[arXiv link](https://arxiv.org/abs/2601.08509)

[NeurIPS 2026 FMTS Workshop Version](https://openreview.net/pdf?id=A6VVm0HVGy)

We provide a scenario-guided multimodal time-series forecasting benchmark in the Energy, Economy, and Politics domains. It connects numerical histories, domain knowledge, source-supported scenarios, controlled relations, and empirical matched cases through **Factual**, **Relational**, and **Grounded Comparison**. The neutral case uses the same historical time series and domain background without a future scenario and serves as the common baseline for all three comparisons.

## Benchmark configuration

- **Factual Comparison:** Checks whether factual scenario information improves prediction of the observed future compared with the neutral case.
- **Relational Comparison:** Checks whether scenario-induced revisions from the neutral forecast respect scenario meaning and relationships. An anchor is one forecasting case with a fixed historical window and forecast origin.
