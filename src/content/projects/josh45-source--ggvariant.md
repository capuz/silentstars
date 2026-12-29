---
repo: "josh45-source/ggvariant"
name: "ggvariant"
description: "Tidy, ggplot2-Native Visualization for Genomic Variants"
readmeQualityOk: true
url: "https://github.com/josh45-source/ggvariant"
homepage: "https://josh45-source.github.io/ggvariant/"
language: "R"
languages: ["R"]
languagePcts: [96]
topics: ["genomics", "ggplot2", "r", "rstats", "rstats-package", "variant-visualization", "vcf"]
stars: 10
forks: 2
openIssues: 3
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-22T16:24:04Z"
lastCommitAt: "2026-12-29T08:08:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 50
maintainers: ["josh45-source", "claude", "M-Colley"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c7d3b16a98b12c4e9b21b8c76b68074bb33cb2fcaf642724c4be73dd2be2d61/josh45-source/ggvariant"
discussionCount: 1
---

# ggvariant <a href="https://josh45-source.github.io/ggvariant/"><img src="https://raw.githubusercontent.com/josh45-source/ggvariant/HEAD/man/figures/logo.png" align="right" height="120" alt="ggvariant website" /></a>

coverage](https://codecov.io/gh/josh45-source/ggvariant/branch/master/graph/badge.svg)](https://app.codecov.io/gh/josh45-source/ggvariant)
experimental](https://img.shields.io/badge/lifecycle-experimental-orange.svg)](https://lifecycle.r-lib.org/articles/stages.html#experimental)

ggvariant reads variant data from a VCF file or a plain data frame and
produces `ggplot2` plots for common tasks in variant review: lollipop
plots of variant position along a gene, consequence summaries by sample
or gene, mutational spectrum charts, and cohort-level comparisons such
as oncoprints and per-sample mutation burden. Every function accepts
either input format and returns a standard `ggplot` object, so the
result composes with any `ggplot2` layer, scale, or theme you already
use. Designed for both wet-lab biologists and experienced
bioinformaticians.

## Installation

Install the released version from CRAN:

``` r
install.packages("ggvariant")
```
