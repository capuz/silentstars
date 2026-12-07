---
repo: "OpenSourceAWE/VortexStepMethod.jl"
name: "VortexStepMethod.jl"
description: "Aerodynamic models of 3D wings using the Vortex Step Method"
readmeQualityOk: true
url: "https://github.com/OpenSourceAWE/VortexStepMethod.jl"
homepage: "https://opensourceawe.github.io/VortexStepMethod.jl/dev/"
language: "Julia"
languages: ["Julia"]
languagePcts: [98]
topics: ["airborne-wind-energy", "awe", "lifting-line-theory", "vortex-methods", "llt", "vsm", "aerodynamic-analysis", "aerodynamics", "aerospace", "foil"]
stars: 21
forks: 2
openIssues: 44
closedIssues: 146
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2025-02-15T12:56:06Z"
lastCommitAt: "2026-12-07T10:09:33Z"
lastReleaseAt: "2025-04-17T16:50:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 65
maintainers: ["1-Bort-1", "1-Bart-1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/933221065/32e4f5e2-0fbd-4330-b496-cb0020534a6a"
---

# Aerodynamic models of 3D wings using the Vortex Step Method 
The Vortex Step Method (VSM) is an enhanced lifting line method that improves upon the classic approach by solving the circulation system at the three-quarter chord position, among the most important details. This adjustment allows for more accurate calculations of lift and drag forces, particularly addressing the shortcomings in induced drag prediction. 
VSM is further refined by coupling it with 2D viscous airfoil polars, making it well-suited for complex geometries, including low aspect ratio wings, as well as configurations with sweep, dihedral, and anhedral angles.

The software presented here includes a couple of examples: a rectangular wing, a leading-edge inflatable kite and a ram-air kite.

This package was translated from the Python code version 1.0.0 available at https://github.com/ocayon/Vortex-Step-Method with some extensions as documented in [News.md](https://github.com/OpenSourceAWE/VortexStepMethod.jl/blob/main/NEWS.md).
