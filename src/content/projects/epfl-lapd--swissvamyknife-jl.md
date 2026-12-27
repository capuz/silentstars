---
repo: "EPFL-LAPD/SwissVAMyKnife.jl"
name: "SwissVAMyKnife.jl"
description: "Julia package for Light Based Tomographic Volumetric Additive Manufacturing."
readmeQualityOk: true
url: "https://github.com/EPFL-LAPD/SwissVAMyKnife.jl"
homepage: "https://epfl-lapd.github.io/SwissVAMyKnife.jl/dev"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["3dprinting", "julia"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-12-15T14:30:01Z"
lastCommitAt: "2026-12-27T18:24:28Z"
lastReleaseAt: "2025-11-27T17:20:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 48
maintainers: ["roflmaostc"]
openGraphImageUrl: "https://opengraph.githubassets.com/55c01ef42b9bd09a4af5ec03d9bef64645f2addc0f38d5f0fc850f8f88c4bd8c/EPFL-LAPD/SwissVAMyKnife.jl"
---

# SwissVAMyKnife.jl

Fast calculation of the patterns for [Tomographic Volumetric Additive Manufacturing](https://www.youtube.com/watch?v=ONBHkzimRbg) (TVAM): 
a projector illuminates a rotating vial with resin, and only the object receives enough light to polymerize.

* **Fast**: 40 steps for a Benchy with 400³ voxels and 400 patterns take 12-18 s on an RTX 3060
* **Same config files** and output files as [Dr.TVAM](https://github.com/rgl-epfl/drtvam)
* Refraction, reflection and absorption in **cylindrical vials**, or straight rays with an index matching bath
* [Wave optics](https://epfl-lapd.github.io/SwissVAMyKnife.jl/dev/wave_optics) for prints with features of a few µm
* CUDA and multithreaded CPU, on Windows, Linux and macOS

## SwissVAMyKnife or Dr.TVAM?
For ray optics, this package only supports the standard case: a collimated projector, one ray per pixel, and round vials with a resin that does not scatter.
For everything else use [Dr.TVAM](https://github.com/rgl-epfl/drtvam), e.g. for scattering resins, square vials, overprinting or surface-aware optimization.
