---
repo: "FBruzzesi/timebasedcv"
name: "timebasedcv"
description: "Time based splits for cross validation"
readmeQualityOk: true
url: "https://github.com/FBruzzesi/timebasedcv"
homepage: "https://fbruzzesi.github.io/timebasedcv/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["cross-validation", "time-series", "time-series-analysis", "data-science", "python"]
stars: 45
forks: 2
openIssues: 3
closedIssues: 23
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-07-17T19:08:41Z"
lastCommitAt: "2026-12-28T12:16:21Z"
lastReleaseAt: "2025-07-17T15:27:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 35
maintainers: ["FBruzzesi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c1b8d1aead061f824b2fbdfe0e4d7cb0a466238b88a991e1a4cafc60313e351/FBruzzesi/timebasedcv"
---

# Time based cross validation

**timebasedcv** is a Python codebase that provides a cross validation strategy based on time.

---

[Documentation](https://fbruzzesi.github.io/timebasedcv) | [Repository](https://github.com/fbruzzesi/timebasedcv) | [Issue Tracker](https://github.com/fbruzzesi/timebasedcv/issues)

---

## Disclaimer ⚠️

This codebase is experimental and is working for my use cases. It is very probable that there are cases not entirely
covered and for which it could break (badly).
If you find them, please feel free to [open an issue](https://github.com/FBruzzesi/timebasedcv/issues/new) in the repo.

## Description ✨

The current implementation of [scikit-learn TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)
lacks the flexibility of having multiple samples within the same time period (or time unit).

**timebasedcv** addresses such problem by providing a cross validation strategy based on a **time period** rather than
the number of samples. This is useful when the data is time dependent, and the split should keep together samples
within the same time window.
