---
repo: "metapsy-project/metapsyData"
name: "metapsyData"
description: "Read-only repository for the package \"metapsyData\"."
readmeQualityOk: true
url: "https://github.com/metapsy-project/metapsyData"
homepage: "https://metapsy.org/r-package"
language: "R"
languages: ["R", "CSS"]
languagePcts: [51, 37]
topics: ["meta-analysis", "psychotherapy", "r-package"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2022-05-17T15:02:21Z"
lastCommitAt: "2026-12-28T14:41:49Z"
lastReleaseAt: "2022-07-02T12:37:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 66
undervaluedScore: 42
maintainers: ["MathiasHarrer"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2f7437c2c817c285ac95993c77adb0f12df91db5fe2ef7d3dff045c53cc03cd/metapsy-project/metapsyData"
---

This package gives you access to the [Metapsy](https://www.metapsy.org) meta-analytic psychotherapy databases in R. To install the `metapsyData` package, use the following code:

```r
if (!require("devtools"))
  install.packages("devtools")
devtools::install_github("metapsy-project/metapsyData")
```

Once installed, use the `getData()` function with a [database shorthand](https://docs.metapsy.org/databases/#shorthand) to load a database into your R environment. The documentation of the package can be found at [data.metapsy.org](https://data.metapsy.org).

To see all available databases and their shorthands, run `listData()`. Each database has a detailed documentation entry on [docs.metapsy.org](https://docs.metapsy.org/databases).

## Usage Example

```r
library(metapsyData)

# List all available databases
listData()

# Get latest version of the 'depression-inpatients' database
d <- getData("depression-inpatients")

# Show variable description
d$variableDescription()

# Open online documentation
d$openDocumentation()

# Analyze using metapsyTools
library(metapsyTools)
runMetaAnalysis(d)
```
