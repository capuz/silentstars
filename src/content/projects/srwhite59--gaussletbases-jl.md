---
repo: "srwhite59/GaussletBases.jl"
name: "GaussletBases.jl"
description: "Julia package for gausslet and radial gausslet bases for electronic-structure calculations"
readmeQualityOk: true
url: "https://github.com/srwhite59/GaussletBases.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-14T04:50:26Z"
lastCommitAt: "2026-12-29T13:40:35Z"
lastReleaseAt: "2026-09-10T13:49:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 57
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/26641d2b7436e07fec3ad7fa613906c895f31d42ecaef13c67fb02eb169cdf3a/srwhite59/GaussletBases.jl"
---

# GaussletBases.jl

Gausslets are basis functions for electrons in atoms and molecules. Each one is smooth, localized around a point, and orthogonal to its
neighbors. Each one also acts like a point of a grid. So the repulsion between the electrons needs a matrix `V_ij` with N² numbers, not a
table (ij|kl) with N⁴.

GaussletBases.jl makes these bases and the two matrices of a system: h, with the kinetic energy and the nuclei, and V. Hartree–Fock,
DMRG, coupled cluster and other methods can start from them. The library is made for people who want to do something new with gausslets.

## Installation

You need [Julia](https://julialang.org/downloads/) 1.10 or newer. Then, in Julia:

```julia
using Pkg
Pkg.add(url = "https://github.com/srwhite59/GaussletBases.jl")
```

## A first molecule

This is the Hartree–Fock energy of H₂:
