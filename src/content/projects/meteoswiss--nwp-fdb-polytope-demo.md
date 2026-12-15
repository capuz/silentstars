---
repo: "MeteoSwiss/nwp-fdb-polytope-demo"
name: "nwp-fdb-polytope-demo"
description: "Example notebooks for Polytope and FDB data access and processing on CSCS or remotely."
readmeQualityOk: true
url: "https://github.com/MeteoSwiss/nwp-fdb-polytope-demo"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["numericalweatherpredictions"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2024-04-24T09:20:13Z"
lastCommitAt: "2026-12-15T10:04:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 55
maintainers: ["lmeinen", "nnellen", "cfkanesan"]
openGraphImageUrl: "https://opengraph.githubassets.com/f842ffa06c0ba16c6acfd575d5a57bbf8e6c9aa4dc4e2d1b489048488ea589d4/MeteoSwiss/nwp-fdb-polytope-demo"
---

This repository contains examples for using [FDB](https://meteoswiss.atlassian.net/wiki/spaces/IW2/pages/144150401/Realtime+FDB+for+ICON) and [Polytope](https://meteoswiss.atlassian.net/wiki/spaces/IW2/pages/327780397/Polytope) to access ICON forecast data. Additionally, there is a section on how to use [earthkit](https://earthkit.readthedocs.io/en/latest/) with MeteoSwiss' data.

**FDB** allows to retrieve any multi-dimensional dataset of the recent real-time ICON NWP forecasts.
FDB is designed to access **full horizontal fields** (feature extraction is not supported) and it is only accessible from within CSCS.

**Polytope** allows to efficiently extract specific **features** from the same real-time ICON NWP forecast, such as grid point data, time-series, vertical profiles or polygons.
Polytope is an HTTP service and therefore access is not restricted to CSCS (it supports access from LabVM and ACPM).

**earthkit** is an open-source Python library developed by ECMWF that provides powerful tools for weather and climate data, including reading data, metadata inspection, format conversion, regridding, and plotting.

---
