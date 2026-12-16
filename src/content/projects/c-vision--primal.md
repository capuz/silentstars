---
repo: "c-vision/Primal"
name: "Primal"
description: "PRIMAL is a high-performance mathematical optimization solver for linear, mixed-integer, quadratic, and conic programming, designed as a modern, open and extensible alternative to proprietary optimization engines."
readmeQualityOk: true
url: "https://github.com/c-vision/Primal"
language: "C"
languages: ["C", "Mathematical Programming System"]
languagePcts: [58, 36]
stars: 28
forks: 6
openIssues: 4
closedIssues: 26
watchers: 1
contributors: 3
recentReleases: 5
createdAt: "2026-09-12T06:24:44Z"
lastCommitAt: "2026-12-16T16:20:16Z"
lastReleaseAt: "2026-12-05T22:12:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 48
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/708f97dfe922fc13c0d1f7c16bf678c29df27a3701fd19049445841b9155a8bd/c-vision/Primal"
---

# PrimalSolver

PrimalSolver aims to be an open-source alternative to MOSEK for convex and
mixed-integer optimization. Its portable C99 core uses only `libc` and `libm`
and is available through a C API, Python, Julia, and a command-line interface.
Modeling interfaces include CVXPY, JuMP, YALMIP and AMPL.

One solver covers **LP, convex QP and QCQP, SOCP, SDP, exponential and power
cones, MILP, MIQP, and mixed-integer conic problems**, including models with
both integer variables and positive-semidefinite constraints. It combines
continuous conic optimization with simplex and integer search. Continuous
solutions expose primal and dual quantities for checking accuracy. Integer
solves report feasible incumbents and optimality status.
