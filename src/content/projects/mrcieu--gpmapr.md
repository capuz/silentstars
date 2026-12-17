---
repo: "MRCIEU/gpmapr"
name: "gpmapr"
description: "An R interface to https://gpmap.opengwas.io/api/docs"
readmeQualityOk: true
url: "https://github.com/MRCIEU/gpmapr"
homepage: "https://mrcieu.github.io/gpmapr/"
language: "R"
languages: ["R"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 1
closedIssues: 4
watchers: 6
contributors: 3
recentReleases: 2
createdAt: "2025-05-07T16:25:18Z"
lastCommitAt: "2026-12-17T10:22:14Z"
lastReleaseAt: "2026-11-19T17:32:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 48
maintainers: ["andrew-e"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b37ae1cf26a9b5e5d55ddd599f73a92880ff37edeb269e4d855af39268cda65/MRCIEU/gpmapr"
---

# gpmapr

gpmapr is an R client for the [OpenGWAS Genotype-Phenotype Map](https://gpmap.opengwas.io).
You can:
- search the map for traits, genes and variants;
- fetch their colocalization groups, rare-variant results and associations;
- upload your own GWAS to compare against the map.

## Installation

Install the package from GitHub:

``` r
# install.packages("pak")
pak::pak("MRCIEU/gpmapr")
```

## Usage

``` r
library(gpmapr)

# Find a trait, gene or variant
search_gpmap("haemoglobin")

# Then fetch it with the call shown in the `call` column
result <- trait(5020)
head(result$coloc_groups)
```

See `vignette("gpmapr")` to get started.

## Updating

gpmapr checks on the first request of each session that it supports the
version of the GPMap API. If the API has changed, you'll see an error asking
you to update. Update with:

``` r
pak::pak("MRCIEU/gpmapr")
```

then restart R.

## Reproducing an analysis

The GPMap's data is updated over time, and coloc group and rare result ids
change between map versions. Record the versions behind your results:

``` r
gpmap_version()
```
