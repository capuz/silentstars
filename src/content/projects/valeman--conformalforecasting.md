---
repo: "valeman/conformalforecasting"
name: "conformalforecasting"
description: "Blazing-fast, distribution-free probabilistic time-series forecasting — 22 conformal statistical models (AutoForecast, AutoETS, AutoARIMA, AutoTheta, AutoMFLES, AutoTBATS, MSTL, Croston/TSB/ADIDA/IMAPA) with NumPy as the sole hard dependency."
readmeQualityOk: true
url: "https://github.com/valeman/conformalforecasting"
homepage: "https://valeman.github.io/conformalforecasting/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["autoarima", "autoets", "conformal-prediction", "forecasting", "numba", "probabilistic-forecasting", "python", "time-series"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-09T17:13:14Z"
lastCommitAt: "2026-12-17T10:19:32Z"
lastReleaseAt: "2026-12-17T10:19:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 29
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/3b5cd50e6231ced58310aeb89eabae0812f4b4684af387f7b059c78bfb1470da/valeman/conformalforecasting"
---

# ConformalForecasting

**Blazing-Fast, Distribution-Free Probabilistic Time-Series Forecasting**

**23 distribution-free conformal statistical forecasters — replacing AutoETS, AutoARIMA, AutoTheta, AutoMFLES, AutoTBATS, MSTL, and intermittent/renewal demand suites with pure NumPy as the sole hard dependency.**

*100×–1,720× faster · 0.0% failures across 30 public datasets · 0.00% quantile crossings · Exact empirical coverage · [Read the Docs →](https://valeman.github.io/conformalforecasting/)*

---

## Why ConformalForecasting?

Classical statistical forecasting libraries (`statsforecast`, Hyndman's `forecast` / `fable`) suffer from three structural bottlenecks in modern production forecasting:
