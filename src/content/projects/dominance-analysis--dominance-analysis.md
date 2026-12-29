---
repo: "dominance-analysis/dominance-analysis"
name: "dominance-analysis"
description: "This package can be used for dominance analysis or Shapley Value Regression for finding relative importance of predictors on given dataset. This library can be used for key driver analysis or marginal resource allocation models."
readmeQualityOk: true
url: "https://github.com/dominance-analysis/dominance-analysis"
homepage: "https://pypi.org/project/dominance-analysis/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["dominance-analysis", "relative-importance", "keydrivers", "shapley-value", "regression-models", "logistic-regression", "dominance", "predictor", "multiple-regression", "classification-model"]
stars: 181
forks: 62
openIssues: 5
closedIssues: 20
watchers: 21
contributors: 8
recentReleases: 0
createdAt: "2018-12-05T11:44:41Z"
lastCommitAt: "2026-12-29T11:29:23Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 91
undervaluedScore: 28
maintainers: ["psovankumar", "sajanbhagat"]
openGraphImageUrl: "https://opengraph.githubassets.com/bbb269d4a89f61fa71e00c77ace887f45e99a1f38e3d7dd4272eec034361b23d/dominance-analysis/dominance-analysis"
---

# Dominance Analysis

**Dominance Analysis v2.0.0** is a Python package for determining the relative importance of predictors in regression and classification models using game-theoretic dominance analysis (Shapley Value Regression), based on Budescu (1993), Azen & Budescu (2003), and Azen & Traxel (2009).

## What's New in v2.0.0

- **Parallelized core engine (`dominance_analysis.dominance_v2`)** with `n_jobs`, memory-safe batching, OOM protection, and a pure-NumPy Newton-Raphson solver for binary logistic regression.
- **Full v1 functional parity** in v2: raw, correlation, and covariance matrices (`DataFormat`), `incremental_rsquare()`, `dominance_level()`, `predict_*_dominance()`, and native Plotly visualizations (no `cufflinks` dependency).
- **Scikit-learn integration**: `DominanceSelector`, `DominanceRegressor`, `DominanceClassifier`.
- **SHAP comparison**: `ComparisonWithSHAP`.
- **CLI (`dominance`)** and **Streamlit dashboard**.
- **Backward compatibility**: The original v1 module remains completely untouched at `dominance_analysis.dominance`.
