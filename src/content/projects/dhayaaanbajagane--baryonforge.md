---
repo: "DhayaaAnbajagane/BaryonForge"
name: "BaryonForge"
description: "Codebase for generating baryonic properties out of dark matter-only simulations"
readmeQualityOk: true
url: "https://github.com/DhayaaAnbajagane/BaryonForge"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-04-28T20:14:04Z"
lastCommitAt: "2026-12-22T20:21:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 33
maintainers: ["DhayaaAnbajagane"]
openGraphImageUrl: "https://opengraph.githubassets.com/317d4a134f46e306847d98c5dcb560fe3da2fb43ef6fb6b12e979dda8598baa8/DhayaaAnbajagane/BaryonForge"
---

## Overview

A pipeline for *Baryonifying* N-body simulations, by adding baryon-induced corrections to the density field and/or adding thermodynamic fields such as the gas pressure, temperature etc. The entire modelling pipeline is built out of the Core Cosmology Library (CCL). The profile classes can also be used with CCL tools to compute analytic, halo model-based predictions for different power spectra.

## Features

- **Baryonification & Painting**: Modify density fields from N-body simulations and/or paint any field that has a halo profile associated with it

- **Maps, grids, and snapshots**: Work directly with 2D fields (eg. HealPix maps or 2D grids) but can also use 3D grids or full particle snapshots

- **Parallelized**: Painting and baryonification is parallelized under joblib.

A detailed documentation is available at [readthedocs](https://baryonforge.readthedocs.io/en/latest).
