---
repo: "ThomasBury/arfs"
name: "arfs"
description: "All Relevant Feature Selection"
readmeQualityOk: true
url: "https://github.com/ThomasBury/arfs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["shadow-features", "boruta", "feature-selection", "allrelevant", "lightgbm", "discretization-algorithm", "feature-engineering", "machine-learning", "mrmr", "python"]
stars: 146
forks: 18
openIssues: 1
closedIssues: 39
watchers: 3
contributors: 9
recentReleases: 9
createdAt: "2020-11-27T20:08:06Z"
lastCommitAt: "2027-01-01T11:43:10Z"
lastReleaseAt: "2026-12-30T13:50:44Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 49
maintainers: ["ThomasBury", "yqia03"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf6e1b0a8141551c31e9c6a16fd94c84a1153a061d02ab84548e9ba7b2feb227/ThomasBury/arfs"
fundingLinks: ["KO_FI:https://ko-fi.com/V7V72SOHX"]
---

# ARFS feature selection

[Web documentation](https://arfs.readthedocs.io/en/latest/) ·
[PyPI](https://pypi.org/project/arfs/) ·
[Downloads](https://pepy.tech/project/arfs) ·
[Support ARFS on Ko-fi](https://ko-fi.com/V7V72SOHX)

## Installation

Add ARFS to a uv project that supports Python 3.12 or later.

```sh
uv add arfs
```

If you use pip, run this in your Python environment.

```sh
python -m pip install arfs
```

## First fit with GrootCV

This offline example uses one strong predictor and two noise columns. Split the
rows before fitting so selection sees only the training data.
