---
repo: "NOAA-EDAB/buoydata"
name: "buoydata"
description: "Serves up Buoy data from NDBC.gov"
readmeQualityOk: true
url: "https://github.com/NOAA-EDAB/buoydata"
homepage: "https://noaa-edab.github.io/buoydata/"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["data-package", "tools"]
stars: 5
forks: 3
openIssues: 2
closedIssues: 11
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2020-02-07T17:52:49Z"
lastCommitAt: "2026-12-16T16:22:32Z"
lastReleaseAt: "2026-07-22T23:46:48Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 65
maintainers: ["andybeet", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/73ea106334cb59834b9a4fcdab61ceba4de002a745821ba0a43401e300d59fb2/NOAA-EDAB/buoydata"
---

# buoydata <img src="https://raw.githubusercontent.com/NOAA-EDAB/buoydata/HEAD/man/figures/logo.png" align="right" width="120" />

pull](https://github.com/NOAA-EDAB/buoydata/actions/workflows/pull_erddap.yml/badge.svg)](https://github.com/NOAA-EDAB/buoydata/actions/workflows/pull_erddap.yml)

The goal of `buoydata` is to easily download and process buoy data
hosted by [National Data Buoy Center](https://www.ndbc.noaa.gov/).

**Note: the [rnoaa](https://github.com/ropensci/rnoaa) package also has
functions to get buoy data. The difference is that (in
[rnoaa](https://github.com/ropensci/rnoaa)) only one years worth of data
can be downloaded at any time from a single buoy. As of 2023
[rnoaa](https://github.com/ropensci/rnoaa) is no longer officially
supported**

`buoydata` downloads all of the buoys data from ERDDAP ™. In addition
the lazily loaded station description data provided with the package
combines many more attributes (than
[rnoaa](https://github.com/ropensci/rnoaa)) by which to filter.

*Date of most recent data pull: 2026-12-16*

## Installation

``` r
pak::pak("NOAA-EDAB/buoydata")
```
