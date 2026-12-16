---
repo: "jamportz/Trinity"
name: "Trinity"
description: "Programmable 3D fluid simulator running in WebGL."
readmeQualityOk: true
url: "https://github.com/jamportz/Trinity"
language: "JavaScript"
languages: ["JavaScript", "GLSL"]
languagePcts: [75, 20]
stars: 341
forks: 16
openIssues: 0
closedIssues: 0
watchers: 13
contributors: 2
recentReleases: 0
createdAt: "2018-03-31T16:55:38Z"
lastCommitAt: "2026-12-16T02:08:21Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 16
maintainers: ["jamportz"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f18a04d1b81c6491cfc5ca91f9f5341cf5d09d0e7f233b1255e77f6a52abc63/jamportz/Trinity"
---

# Trinity

## Overview

### Simulation and Rendering

Trinity is a WebGL application which solves the [Navier–Stokes equations](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_equations) of fluid/gas dynamics on GPU, and volume renders the resulting fields. 

Only the core simulation logic is hard-coded, while most of the dynamics is determined by user-written GLSL programs (written in the browser) which specify the injection of fluid velocity and temperature, application of external forces, and the presence of solid obstacles which the fluid collides with. Hot fluid is simulated by injection of a scalar field representing temperature, which is then passively advected and made to affect the dynamics according to buoyancy forces. In general, up to four scalar fields (collectively referred to as "the temperature") may be passively advected and used to drive the dynamics.
