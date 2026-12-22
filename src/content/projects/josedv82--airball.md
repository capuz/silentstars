---
repo: "josedv82/airball"
name: "airball"
description: "An R package to extract common schedule and travel metrics for NBA teams."
readmeQualityOk: true
url: "https://github.com/josedv82/airball"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["nba", "schedule", "r", "nbastats", "rpackage"]
stars: 24
forks: 2
openIssues: 3
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-11-27T23:56:57Z"
lastCommitAt: "2026-12-22T08:54:13Z"
lastReleaseAt: "2024-11-19T07:20:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 47
maintainers: ["josedv82"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9c5ad338c2e389698ebc2a935e1a333f1712586c218ec75ccac576e46da91cc/josedv82/airball"
---

# {airball}

Schedule, travel and recovery-load metrics for NBA teams: how hard was
the schedule around this game?

> The same metrics are also served over HTTP by
> [airball_api](https://github.com/josedv82/airball_api), live at
> https://airball-api.onrender.com. Use the package for raw
> tables and your own analysis; use the API when a dashboard or
> app just needs the numbers.

## Why

The impact of schedule density and fixture congestion on team
performance and injury risk is frequently discussed across sports and
leagues. **{airball}** computes the common schedule and travel metrics
practitioners model with — distance travelled, time-zone change, rest,
density — from public data, at team and player level, with definitions
kept consistent and provenance recorded on every result.

## Installation

Not on CRAN. Install the development version from GitHub:

```r
# install.packages("remotes")
remotes::install_github("josedv82/airball")

# Schedule data comes via hoopR (Suggests, installed separately):
install.packages("hoopR")
```
