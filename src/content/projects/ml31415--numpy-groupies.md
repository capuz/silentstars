---
repo: "ml31415/numpy-groupies"
name: "numpy-groupies"
description: "Optimised tools for group-indexing operations: aggregated sum and more"
readmeQualityOk: true
url: "https://github.com/ml31415/numpy-groupies"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["numpy", "python", "groupby", "numba"]
stars: 210
forks: 29
openIssues: 5
closedIssues: 209
watchers: 6
contributors: 14
recentReleases: 0
createdAt: "2013-05-31T18:38:56Z"
lastCommitAt: "2026-12-22T19:20:36Z"
lastReleaseAt: "2023-09-22T15:34:03Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 41
maintainers: ["ml31415", "Boulea7", "Aman-Jangid"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3f27aacf1c4bf4c6e80e07634eb9ce9a626303668589390117998a7859fdc8e/ml31415/numpy-groupies"
---

# numpy-groupies

**Fast group-by aggregation on plain NumPy arrays.** Give it values and a group label for each value, get back one
result per group — sum, mean, std, median, min/max, argmax, cumulative sums, custom functions and more. No DataFrame
required, with an optional [Numba](https://numba.pydata.org/) implementation for speed.

```python
import numpy as np
import numpy_groupies as npg

group_idx = np.array([3, 0, 0, 1, 0, 3, 5, 5, 0, 4])
a = np.array([13.2, 3.5, 3.5, -8.2, 3.0, 13.4, 99.2, -7.1, 0.0, 53.7])

npg.aggregate(group_idx, a, func="sum", fill_value=0)
# array([10. , -8.2,  0. , 26.6, 53.7, 92.1])
#  group:  0     1    2     3     4     5
```

Group 2 never occurs in `group_idx`, so its slot is filled with `fill_value`.

**Contents:**
[Why numpy-groupies?](#why-numpy-groupies) ·
[Installation](#installation) ·
[Quickstart](#quickstart) ·
[Input forms](#input-forms) ·
[Named columns](#named-columns-pandas-and-polars) ·
[Functions](#functions) ·
[Helper tools](#helper-tools) ·
[Implementations](#implementations) ·
[Performance](#performance) ·
[Development](#development)
