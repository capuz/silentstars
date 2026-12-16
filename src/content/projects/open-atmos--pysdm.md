---
repo: "open-atmos/PySDM"
name: "PySDM"
description: "Pythonic particle-based (super-droplet) cloud microphysics (and aqueous-chemistry) package with box, parcel & 1D/2D prescribed-flow examples in Python, Julia and Matlab"
readmeQualityOk: true
url: "https://github.com/open-atmos/PySDM"
homepage: "https://open-atmos.github.io/PySDM/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["physics-simulation", "monte-carlo-simulation", "gpu-computing", "atmospheric-modelling", "particle-system", "numba", "thrust", "nvrtc", "pint", "atmospheric-physics"]
stars: 98
forks: 64
openIssues: 199
closedIssues: 531
watchers: 5
contributors: 42
recentReleases: 0
createdAt: "2019-07-26T18:41:26Z"
lastCommitAt: "2026-12-16T08:16:56Z"
lastReleaseAt: "2021-09-15T18:50:33Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "community_hub", "fork_magnet"]
healthScore: 91
undervaluedScore: 52
maintainers: ["dependabot[bot]", "slayoo", "AgnieszkaZaba"]
openGraphImageUrl: "https://opengraph.githubassets.com/448920f4f3ce547b4ed84185b13969146fa0ad3443a59f6676e2235e9619404b/open-atmos/PySDM"
discussionCount: 25
---

# <img src="https://raw.githubusercontent.com/open-atmos/PySDM/main/docs/logos/pysdm_logo.svg" width=100 height=146 alt="pysdm logo">

PySDM is a package for simulating the dynamics of population of particles. 
It is intended to serve as a building block for simulation systems modelling
  fluid flows involving a dispersed phase,
  with PySDM being responsible for representation of the dispersed phase.
Currently, the development is focused on atmospheric cloud physics
  applications, in particular on modelling the dynamics of particles immersed in moist air 
  using the particle-based (a.k.a. super-droplet) approach 
  to represent aerosol/cloud/rain microphysics.
PySDM supports a range of cloud microphysical processes, including condensational growth,
  collisional coalescence and breakup, and freezing.

The package features a Pythonic high-performance implementation of the 
  Super-Droplet Method (SDM) Monte-Carlo algorithm for representing collisional growth 
  ([Shima et al. 2009](https://doi.org/10.1002/qj.441)), hence the name. 

PySDM documentation is maintained at: [https://open-atmos.github.io/PySDM](https://open-atmos.github.io/PySDM)
