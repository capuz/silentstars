---
repo: "geirev/EnKF_analysis"
name: "EnKF_analysis"
description: "EnKF analysis routines in Fortran 90.  Stochastich and SQRT formulations with subspace inversion."
readmeQualityOk: true
url: "https://github.com/geirev/EnKF_analysis"
language: "Fortran"
languages: ["Fortran"]
languagePcts: [85]
topics: ["enkf", "ensemble-kalman-filter", "kalman", "kalman-filter"]
stars: 14
forks: 19
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2019-09-26T10:32:56Z"
lastCommitAt: "2026-12-29T17:48:07Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 52
maintainers: ["geirev"]
openGraphImageUrl: "https://opengraph.githubassets.com/550ad211ac9832a8441985972d6f3eeb72c5fe44984b2ecead65cf9c68a20152/geirev/EnKF_analysis"
---

# EnKF_analysis

Fortran ensemble Kalman analysis routines for stochastic and deterministic
(square-root) updates, with observation-space and projected subspace inversion,
mean-preserving rotations, inflation, iterative ensemble smoothing (IES),
ES-MDA, and an example of global/local analysis.

## Build and test

Requirements: a Fortran compiler, BLAS and LAPACK. The original 1D example also
requires FFTW3 and the companion [EnKF_sampling](https://github.com/geirev/EnKF_sampling)
repository in a sibling directory.

On Ubuntu with GNU Fortran:

```sh
sudo apt install gfortran libblas-dev liblapack-dev libfftw3-dev
git clone https://github.com/geirev/EnKF_sampling.git
git clone https://github.com/geirev/EnKF_analysis.git
cd EnKF_analysis
make -C lib -j
make -C test -j BINDIR="$HOME/bin"
"$HOME/bin/testEnKF"
```
