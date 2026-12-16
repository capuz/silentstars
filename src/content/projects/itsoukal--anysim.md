---
repo: "itsoukal/anySim"
name: "anySim"
description: "An R package  for the stochastic simulation of processes with any marginal distribution and correlation structure"
readmeQualityOk: true
url: "https://github.com/itsoukal/anySim"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["stochastic-processes", "time-series", "simulation", "stochastic-simulation", "rainfall", "weather-simulation", "data-science", "non-gaussian", "distributions", "correlation-structure"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2019-07-12T08:52:41Z"
lastCommitAt: "2026-12-16T01:00:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 53
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/02188e75f55110873b3725d1315fdeda36a487bb862f6e252e64153d1f174755/itsoukal/anySim"
---

# anySim

**Stochastic simulation of processes with any marginal distribution and correlation structure**

anySim is an R package for generating synthetic time series and random fields (e.g., rainfall, runoff,
temperature, wind speed, water demand) that reproduce a target marginal distribution (continuous, discrete
or mixed, such as zero-inflated) together with a target correlation structure (short- or long-range).

## How it works

Each model simulates an auxiliary Gaussian process $`Z`$ and maps it to the target domain through the
inverse CDF of the target marginal $`F_X`$:

```math
X = F_X^{-1}\left(\Phi(Z)\right) \qquad\qquad (1)
```

Because this mapping changes correlations, the Gaussian process is given *equivalent* correlations
$`\rho_z`$, chosen so that the mapped process has the target ones. They are found by inverting the
Nataf integral, which gives the correlation in the target domain,

```math
\rho_x = \frac{E[XY] - \mu_X \mu_Y}{\sigma_X \sigma_Y} \qquad\qquad (2)
```

as a function of $`\rho_z`$ through
