---
repo: "Paul-Haimerl/PAGFL"
name: "PAGFL"
description: "Simultaneously identify latent group structures and estimate group-specific coefficients in (time-varying) panel data models"
readmeQualityOk: true
url: "https://github.com/Paul-Haimerl/PAGFL"
homepage: "https://doi.org/10.1093/ectj/utag034"
language: "R"
languages: ["R", "C++"]
languagePcts: [65, 35]
topics: ["classification", "panel-data-model", "time-varying-coefficients"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-12-25T18:17:09Z"
lastCommitAt: "2026-12-01T11:55:58Z"
lastReleaseAt: "2025-12-07T13:20:59Z"
status: "thriving"
tags: []
healthScore: 65
undervaluedScore: 42
maintainers: ["Paul-Haimerl"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a8726d3bfa50a8281615879a6e8064cb7653aa863593769d4d5cded9220088b/Paul-Haimerl/PAGFL"
---

# PAGFL <img src="https://raw.githubusercontent.com/Paul-Haimerl/PAGFL/HEAD/man/figures/icon.png" align="right" width="130" />

status](https://www.r-pkg.org/badges/version/PAGFL)](https://cran.r-project.org/package=PAGFL)
v3](https://img.shields.io/badge/License-AGPLv3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0.html)

Latent group structures are common in panel data. Ignoring differences
between groups can introduce bias, while estimating separate
coefficients for every cross-sectional unit can be imprecise. Ignoring
changes in slope coefficients over time can also lead to inconsistent
estimates.

The package implements the pairwise adaptive group fused Lasso (*PAGFL*)
of Mehrabani ([2023](https://doi.org/10.1016/j.jeconom.2022.12.002)) and
*FUSE-TIME* of Haimerl et al. (2026). *PAGFL* estimates latent groups
and their coefficients jointly. *FUSE-TIME* extends the method to
smoothly time-varying coefficients.

The examples below show how to use both methods.

## Installation

Install the development version (1.2.0) from
[GitHub](https://github.com/):

``` r
# install.packages("devtools")
devtools::install_github("Paul-Haimerl/PAGFL")
library(PAGFL)
```
