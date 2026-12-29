---
repo: "lawrenceberry/modax"
name: "modax"
description: "GPU-accelerated ODE solvers optimised for massive ensembles of low-dimensional systems"
readmeQualityOk: true
url: "https://github.com/lawrenceberry/modax"
homepage: "https://lawrenceberry.github.io/modax/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 20
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-03-10T10:47:51Z"
lastCommitAt: "2026-12-29T18:02:40Z"
lastReleaseAt: "2026-12-21T17:54:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 67
maintainers: ["lawrenceberry", "github-actions[bot]", "sh2099"]
openGraphImageUrl: "https://opengraph.githubassets.com/d52b1effb9fd119a2733b752a6fefc245057d871c106bb31bb3adf57382c19fb/lawrenceberry/modax"
---

`modax` is a library of GPU-accelerated ODE solvers optimised for solving **massive ensembles** (1k-100k) of low-dimensional (<200D) ODE trajectories, built on JAX and Numba-CUDA-MLIR. Applications include: Bayesian parameter estimation, uncertainty quantification and the integration of physically uncoupled systems.

Every solver is compiled as a **custom CUDA kernel** using Numba-CUDA-MLIR. Each ODE trajectory is solved within its own CUDA thread and results are exposed to JAX as an XLA FFI custom call. Calls to `modax` therefore behave as ordinary JAX primitives. They are `jit`-traceable, auto-differentiable and a `vmap` over a single solve lowers to one native ensemble launch.

The [documentation](https://lawrenceberry.github.io/modax/) covers the solver
API and explains how to use the library. The [paper](https://arxiv.org/abs/2609.35661) details the technical implementation, example applications and performance benchmarks against other GPU-accelerated ODE libraries in Julia and Python.

## Installation

```bash
pip install "modax-solvers[cuda13]"   # or [cuda12]; Python 3.10 needs cuda12
```
