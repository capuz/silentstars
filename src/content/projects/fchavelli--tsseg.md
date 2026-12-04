---
repo: "fchavelli/tsseg"
name: "tsseg"
description: "A Python library for Time Series Segmentation [ECML-PKDD'26]"
readmeQualityOk: true
url: "https://github.com/fchavelli/tsseg"
homepage: "https://fchavelli.github.io/tsseg"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["change-point-detection", "machine-learning", "python", "state-detection", "time-series", "segmentation", "regime-detection"]
stars: 19
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2025-07-23T07:08:53Z"
lastCommitAt: "2026-12-04T04:42:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 68
maintainers: ["fchavelli"]
openGraphImageUrl: "https://opengraph.githubassets.com/f657cf598e8c77fff806849a264375512d0ba605996e8c2e4fd9df67a425105d/fchavelli/tsseg"
---

Change point detection and state detection: 40+ algorithms, one scikit-learn-style API

## What is tsseg?

**tsseg** unifies algorithms for **time series segmentation**
behind a single API, with evaluation metrics and an exploratory interactive demo. It covers the two faces of the problem:

| | Change point detection | State detection |
| --- | --- | --- |
| **Question** | _Where_ does the behaviour of the series change? | _Which_ recurring state is each time point in? |
| **Output** | the sorted indices where a new segment starts | one integer label per time point |
| **Example** | `[580, 1125, 2050, 2465, 3995]` | `[0, 0, …, 2, 2, …, 1, 1, …, 0, 0, …]` |
