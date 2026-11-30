---
repo: "Abson-dev/sdmApp"
name: "sdmApp"
description: "species distribution models application"
readmeQualityOk: true
url: "https://github.com/Abson-dev/sdmApp"
language: "CSS"
languages: ["CSS", "R"]
languagePcts: [63, 36]
stars: 5
forks: 1
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2020-11-25T09:17:57Z"
lastCommitAt: "2026-11-30T19:33:18Z"
lastReleaseAt: "2021-01-22T13:56:51Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 65
undervaluedScore: 58
maintainers: ["Abson-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab9986d8e4a2fdb3aff015ddb6ccae7a6b60daf721fcafc52062558725b5378e/Abson-dev/sdmApp"
---

# sdmApp <img src="https://raw.githubusercontent.com/Abson-dev/sdmApp/HEAD/man/figures/logo.png" align="right" height="139" alt="sdmApp logo" />

`sdmApp` is an R package containing a Shiny application that lets non-expert
R users model species distribution. It brings a reproducible workflow for
species distribution modelling into a single, user-friendly environment.
`sdmApp` takes raster data (in any format supported by the `terra` package)
and species occurrence data (several formats supported) as input, and
provides an interactive graphical user interface (GUI).

## CRAN status

`sdmApp` is **not currently available on CRAN**. It was archived on
2024-02-10 because check problems were not corrected in time, following an
earlier archival on 2021-07-06 caused by its dependency on `CENFA`, which
had itself been archived.

Both blockers are now resolved: `sdmApp` no longer depends on `rgdal` or
`rgeos` (retired in October 2023), and it computes the ecological-niche
factor analysis itself instead of relying on `CENFA`. Until it is back on
CRAN, install it from GitHub (see below).
