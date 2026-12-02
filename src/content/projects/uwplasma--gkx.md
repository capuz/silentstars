---
repo: "uwplasma/GKX"
name: "GKX"
description: "Gyrokinetic Spectral Solver of Plasma Turbulence"
readmeQualityOk: true
url: "https://github.com/uwplasma/GKX"
homepage: "https://gkx.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 3
openIssues: 2
closedIssues: 16
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2025-09-15T14:12:05Z"
lastCommitAt: "2026-12-01T23:33:39Z"
lastReleaseAt: "2026-04-30T04:56:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 90
maintainers: ["rogeriojorge", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bc1f03b20478aa0fcebda974a48de17d5275a3262222a94d48440b32dfdc85b/uwplasma/GKX"
---

# GKX

GKX is a JAX gyrokinetic solver for tokamak and stellarator flux tubes. It
reads a VMEC, VMEX, DESC or GVEC equilibrium or a GX-style `*.eik.nc`
geometry file, or builds an analytic Miller, s-alpha, slab or mirror geometry, and
computes linear stability and nonlinear turbulence in a Hermite-Laguerre
velocity basis. Linear growth rates and fixed-step nonlinear
heat-flux windows are differentiable, equilibrium included, and the tests
compare those gradients with finite differences on CPU. The adaptive-step
nonlinear run and its saturation stop are not differentiated.

## Comparison across gyrokinetic codes

GKX, GX, GS2 and stella solve the same Cyclone and W7-X flux-tube problems in
GX units: linear growth rate and frequency, wall time, and the nonlinear
Cyclone heat flux. Redraw the figures with
`python docs/figures/four_code_comparison.py`, which reads
`docs/figures/four_code_comparison.json`. The GKX runs use the decks in
`benchmarks/cases`; the GX, GS2 and stella runs need those codes installed.
Resolutions, hardware and caveats are in the
[validation guide](https://github.com/uwplasma/GKX/blob/HEAD/docs/validation.rst).
