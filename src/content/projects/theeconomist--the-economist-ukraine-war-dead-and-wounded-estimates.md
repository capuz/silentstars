---
repo: "TheEconomist/the-economist-ukraine-war-dead-and-wounded-estimates"
name: "the-economist-ukraine-war-dead-and-wounded-estimates"
description: "Estimates of dead and wounded in the Ukraine War (2022-)"
readmeQualityOk: true
url: "https://github.com/TheEconomist/the-economist-ukraine-war-dead-and-wounded-estimates"
language: "R"
languages: ["R"]
languagePcts: [96]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-07-03T11:49:54Z"
lastCommitAt: "2026-12-24T12:32:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 76
maintainers: ["sondreus"]
openGraphImageUrl: "https://opengraph.githubassets.com/78459bf7eedfde03f42b8fc17600d36e5f738128c09701598efafb832ff9765e/TheEconomist/the-economist-ukraine-war-dead-and-wounded-estimates"
---

# Meta-estimates of dead and wounded in the Russia-Ukraine war (2022-)

## Live estimates

As of **2026-12-24**:
- Estimated deaths: **614,000** to **977,000** (or, roughly **774,000**)
- Estimated casualties: **1,430,000** to **2,299,000** (or, roughly **1,813,000**)

Our estimate combines public and leaked intelligence on military casualties in the Russia–Ukraine war with geospatial data on conflict intensity derived from our war-fire system and calculations of shifts in areas of control. We fit a generalized additive model (using R’s mgcv package) with three types of predictors:

* Temporal trend: days since 24 February 2022
* Changes in territory: cumulative net changes in area controlled by each side
* War intensity: a tensor-product smooth of cumulative war-fire activity (the sum of daily logged firing events) and cloud cover, both stratified by area of control

From this GAM we derive daily point estimates, 95% confidence intervals and prediction intervals for casualties and fatalities dating back to the start of the invasion. At present we report only Russian losses, as there are too few credible data on Ukrainian fallen to support a robust meta-estimate.
