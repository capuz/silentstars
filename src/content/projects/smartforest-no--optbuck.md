---
repo: "SmartForest-no/optBuck"
name: "optBuck"
description: "Optimal bucking"
readmeQualityOk: true
url: "https://github.com/SmartForest-no/optBuck"
language: "R"
languages: ["R"]
languagePcts: [99]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2022-02-23T14:13:47Z"
lastCommitAt: "2026-12-15T10:02:45Z"
lastReleaseAt: "2026-11-23T13:46:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 79
maintainers: ["lennartnoordermeer"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcf2bb5337c8bcf9e5591e88449354b4ce3c78baeed08c5e30376a9aac1dc790/SmartForest-no/optBuck"
---

# optBuck

optBuck simulates bucking: for each stem it finds the cutting pattern that gives the highest total value under a
given set of assortments and prices. It reads and writes StanForD 2010 files (`.hpr`, `.pin`) and has a Shiny app.
It works for Norway spruce and Scots pine. It does three things:

* **Simulate** how prices, assortments and their requirements change bucking and value. Compare two sets of
  bucking instructions on stems from the national forest inventory, a tree list or an `.hpr` file.
* **Tune** a price matrix so that bucking follows a buyer's demand matrix.
* **Evaluate** a harvester's production file: compare the recorded bucking with the best possible bucking.

## Installation

optBuck needs R 4.1 or later. Install it from GitHub:

```r
install.packages("remotes")
remotes::install_github("SmartForest-no/optBuck", upgrade = "never")
```
