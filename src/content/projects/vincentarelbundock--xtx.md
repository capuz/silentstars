---
repo: "vincentarelbundock/XtX"
name: "XtX"
description: "XtX: fast operations on design matrices in R and Python"
readmeQualityOk: true
url: "https://github.com/vincentarelbundock/XtX"
homepage: "https://vincentarelbundock.github.io/XtX"
language: "R"
languages: ["R", "C"]
languagePcts: [40, 38]
stars: 9
forks: 1
openIssues: 12
closedIssues: 13
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-25T15:27:50Z"
lastCommitAt: "2026-12-28T14:41:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 48
maintainers: ["vincentarelbundock"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfc33ff2b269e3712b1ffe23657cc84d2327c0c8c31956422bf59ba81a7fe93a/vincentarelbundock/XtX"
---

# XtX

`XtX` builds model matrices from a formula and data, and computes with them without forming the dense matrix. A design keeps the factor codes, the numeric variables and the contrasts; products, sums and quadratic forms are computed from them directly, skipping the zeros of the dummy columns. The dense matrix, when you ask for it, is identical bit for bit to `model.matrix()` in R and to formulaic's `model_matrix()` in Python. Products and sums agree with the dense computation up to floating point rounding.

The R and Python packages share the same C kernels (`c/`). Documentation, benchmarks and recipes: <https://vincentarelbundock.github.io/XtX>

## R

```r
# install.packages("remotes")
remotes::install_github("vincentarelbundock/XtX/r")
```
