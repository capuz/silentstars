---
repo: "ejolly/pymer4"
name: "pymer4"
description: "All the convenience of lme4 in python"
readmeQualityOk: true
url: "https://github.com/ejolly/pymer4"
homepage: "http://eshinjolly.com/pymer4"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["lme4", "python", "mixed-models"]
stars: 237
forks: 32
openIssues: 9
closedIssues: 113
watchers: 6
contributors: 9
recentReleases: 0
createdAt: "2017-05-08T07:27:02Z"
lastCommitAt: "2026-12-02T09:26:08Z"
lastReleaseAt: "2022-04-26T16:40:34Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 87
undervaluedScore: 25
maintainers: ["ejolly", "rmalouf", "Ben-FCC"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b70e20abd201016188ed2405128a1fa7e0b3797860941a51ec1e488e81424c6/ejolly/pymer4"
---

# Pymer4: Generalized Linear & Multi-level Models in Python

`pymer4` is a statistics library for estimating various regression models, multi-level models, and generalized-linear-mixed models in Python. Jealous of R's lovely model syntax but prefer to work in the scientific Python ecosystem? This package has got you covered! `pymer4` provides a clean interface that hides the back-and-forth code required when moving between R and Python. This is accomplished using [rpy2](https://rpy2.github.io/doc/latest/html/index.html) to interface between languages.

Check out the [documentation here](https://eshinjolly.com/pymer4)

```python
from pymer4.models import lm, lmer
from pymer4 import load_dataset

sleep = load_dataset('sleep')

# Linear regression
ols = lm('Reaction ~ Days', data=sleep)
ols.fit()

# Multi-level model
lmm = lmer('Reaction ~ Days + (Days | Subject)', data=sleep)
lmm.fit()
```
