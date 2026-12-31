---
repo: "KirillTushin/target_encoding"
name: "target_encoding"
description: "Cross-fitted target encoding for Python and scikit-learn. Encode categories, numeric bins and feature interactions in one pipeline."
readmeQualityOk: true
url: "https://github.com/KirillTushin/target_encoding"
homepage: "https://kirilltushin.github.io/target_encoding/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["categorical-encoding", "categorical-features", "cross-fitting", "feature-engineering", "feature-interactions", "machine-learning", "mean-encoding", "python", "scikit-learn", "tabular-data"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2019-04-01T14:28:57Z"
lastCommitAt: "2026-12-30T04:45:41Z"
lastReleaseAt: "2026-12-22T07:00:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 78
undervaluedScore: 58
maintainers: ["KirillTushin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/178881203/345af278-2bac-4938-b357-3a7552a86df6"
promoted: true
---

# Target encoding

**Turn categories, numeric bins and pairs of features into target means in a scikit-learn pipeline.** A city becomes a purchase rate. A product becomes an average price. During cross-fitting, each training row gets its features from other folds to keep its own label out of the calculation.

**Try it in your browser** · [When two 50% averages hide a 90% purchase rate](https://kirilltushin.github.io/target_encoding/) · [Spot target leakage](https://kirilltushin.github.io/target_encoding/grouped.html) · [Compare 30 datasets](https://kirilltushin.github.io/target_encoding/benchmarks.html)

[Quick start](#quick-start) · [The math](#how-target-encoding-works) · [Cross-fitting](#why-training-values-differ) · [Models](#using-the-encoder) · [Parameters](#parameters) · [Benchmarks](#benchmarks)

## Quick start

```sh
python -m pip install target-encoding
```

This README covers **2.0.0**. To install this checkout, run `python -m pip install .` at the repository root. Python 3.9+, NumPy, scikit-learn and joblib are required.

Each row below represents a visit. A purchase is `1` and a visit without a purchase is `0`.
