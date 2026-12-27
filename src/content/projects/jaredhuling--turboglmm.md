---
repo: "jaredhuling/turboglmm"
name: "turboglmm"
description: "Fast and robust generalized linear mixed models in R, with lme4 syntax, crossed designs with tens of thousands of levels, and inferential features"
readmeQualityOk: true
url: "https://github.com/jaredhuling/turboglmm"
homepage: "https://jaredhuling.org/turboglmm/"
language: "R"
languages: ["R", "C++"]
languagePcts: [69, 31]
topics: ["generalized-linear-mixed-models", "linear-mixed-effects", "linear-mixed-effects-modelling", "linear-mixed-model", "linear-mixed-models", "mixed-models", "hierarchical-models", "longitudinal-data", "r-package", "rcpp"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-25T18:57:59Z"
lastCommitAt: "2026-12-27T18:24:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 30
maintainers: ["jaredhuling"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f20e9f2083812144e832a72b9525d9365732fa0c459cff19799e728b4f91727/jaredhuling/turboglmm"
---

# turboglmm <img src="https://raw.githubusercontent.com/jaredhuling/turboglmm/HEAD/man/figures/logo.png" align="right" height="160" alt="The turboglmm logo: a snail whose shell is a turbocharger wheel around the curves of a mixed logistic model" />

*turboglmm* fits generalized linear mixed models in R by maximum likelihood or restricted maximum likelihood (REML). Its formula syntax is that of *lme4*, and it covers the response distributions, zero-inflation models, and dispersion models that are often fitted with *glmmTMB*. It is intended for two situations in which these models can be difficult to use: data sets for which a fit takes minutes or longer, and data sets that lead to convergence warnings or implausible estimates. On crossed designs with 73,000 to 100,000 binary observations, *turboglmm* required 10 to 21 times less computing time than *glmmTMB* and 36 to 150 times less than *lme4*, at the same maximized likelihood.

The package is under development, and its interface may change.

## Installation

```r
remotes::install_github("jaredhuling/turboglmm", build_vignettes = TRUE)
```
