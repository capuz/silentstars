---
repo: "jacobwilliams/Fortran-Astrodynamics-Toolkit"
name: "Fortran-Astrodynamics-Toolkit"
description: "A Modern Fortran Library for Astrodynamics 🚀"
readmeQualityOk: true
url: "https://github.com/jacobwilliams/Fortran-Astrodynamics-Toolkit"
language: "Fortran"
languages: ["Fortran"]
languagePcts: [98]
topics: ["fortran", "astrodynamics", "orbital-mechanics", "orbital-simulation", "ephemeris", "runge-kutta", "runge-kutta-adaptive-step-size", "gravity-field", "fortran-package-manager"]
stars: 215
forks: 60
openIssues: 7
closedIssues: 26
watchers: 25
contributors: 2
recentReleases: 0
createdAt: "2014-07-13T04:20:40Z"
lastCommitAt: "2026-12-19T16:45:49Z"
lastReleaseAt: "2022-08-07T18:40:39Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 81
undervaluedScore: 24
maintainers: ["jacobwilliams"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/21782788/96aa159d-a766-4d56-a90a-45006f2caae7"
---

============

## Overview

The goal of the Fortran Astrodynamics Toolkit is to produce a comprehensive library, written in modern Fortran (Fortran 2008+), of all the standard orbital mechanics algorithms.  This is a work in progress.  Currently-implemented and proposed capabilities include:

 * Lambert solvers
   - [x] Gooding
   - [x] Izzo
   - [x] Arora
 * Kepler propagators
   - [x] Gooding
   - [x] Shepperd
   - [x] Goodyear
 * ODE solvers (with event-finding)
   - [x] Runge-Kutta
   - [ ] Nystrom
   - [ ] Adams
 * Force models
   - [ ] point mass gravity field
   - [x] geopotential gravity
   - [x] solar radiation pressure
   - [ ] atmospheric drag
   - [ ] relativistic effects
 * Reference frames
   - [x] IAU_EARTH
   - [x] IAU_MOON
 * Celestial Body Ephemerides
   - [x] JPLEPH
   - [x] SPICE
   - [x] Analytical Moon w.r.t Earth
   - [x] Analytical solar system primary bodies
 * Alternate equations of motion
   - [x] Circular restricted three-body problem
   - [x] Clohessy-Wiltshire
   - [x] Modified equinoctial elements
 * Misc
   - [x] orbital element conversions
   - [x] halo orbits
   - [x] solar eclipsing
   - [ ] targeting and optimization
   - [ ] spacecraft engine…
