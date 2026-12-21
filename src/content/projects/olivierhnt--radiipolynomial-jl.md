---
repo: "OlivierHnt/RadiiPolynomial.jl"
name: "RadiiPolynomial.jl"
description: "Library for computer-assisted proofs in dynamical systems"
readmeQualityOk: true
url: "https://github.com/OlivierHnt/RadiiPolynomial.jl"
homepage: "https://olivierhnt.github.io/RadiiPolynomial.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["computer-assisted-proofs", "dynamical-systems", "julia", "nonlinear-equations", "rigorous-numerics", "infinite-dimensions"]
stars: 30
forks: 5
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2021-11-10T12:07:09Z"
lastCommitAt: "2026-12-21T14:41:09Z"
lastReleaseAt: "2022-02-21T18:02:25Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 64
maintainers: ["OlivierHnt"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/426607582/c9295075-582a-4773-a30b-9db3430e99b1"
---

**RadiiPolynomial.jl** is a Julia package for computer-assisted proofs in dynamical systems.
Given a numerical approximation of a solution, it computes a rigorous radius $r$ such that an exact solution exists, and is unique, within distance $r$ of the approximation.

The package provides the sequence spaces, operators and norms the validation argument requires.
It also relies on [IntervalArithmetic.jl](https://github.com/JuliaIntervals/IntervalArithmetic.jl) to control rounding errors.

Typical applications include:

⚡ Steady states, periodic orbits

⚡ Invariant manifolds, connecting orbits

⚡ Bifurcation, branches of solutions

### 📦 Installation

RadiiPolynomial requires Julia v1.10 or above ([julialang.org/downloads](https://julialang.org/downloads)).

```julia
julia> using Pkg

julia> Pkg.add("RadiiPolynomial")
```

### 🔎 A complete validation

Here is a computer-assisted proof of a solution to the initial value problem

```math
\begin{cases}
\dot{u}(t) = u(t)(1 - u(t)), & t \in [-2, 2],\\
u(0) = 1/2.
\end{cases}
```
