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
openIssues: 20
closedIssues: 16
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2025-09-15T14:12:05Z"
lastCommitAt: "2026-12-08T13:44:16Z"
lastReleaseAt: "2026-04-30T04:56:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 82
maintainers: ["rogeriojorge"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bc1f03b20478aa0fcebda974a48de17d5275a3262222a94d48440b32dfdc85b/uwplasma/GKX"
---

# GKX

GKX is a gyrokinetic code for turbulence and stability in tokamaks,
stellarators and magnetic mirrors. It is written for physicists and device
designers who need growth rates, turbulent heat fluxes and their derivatives
with respect to the equilibrium. GKX solves the flux-tube gyrokinetic equations
in a Hermite-Laguerre velocity basis with JAX, on CPUs and GPUs, from a TOML
deck or from Python. Linear growth rates and fixed-step nonlinear heat-flux
windows are differentiable, equilibrium included, and the tests compare those
gradients with finite differences on CPU. The adaptive-step nonlinear run and
its saturation stop are not differentiated.

## Install

```bash
pip install gkx
```

Python 3.10 or newer. The wheel installs CPU JAX; for GPUs add an accelerator
JAX wheel ([JAX install guide](https://docs.jax.dev/en/latest/installation.html)).
Every input except DESC, GVEC and in-memory VMEX states works out of the box;
those need one more package each ([Geometry](#geometry)).
