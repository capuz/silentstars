---
repo: "emptiesvoid-cloud/QF_solver"
name: "QF_solver"
description: "Open-source Python FEM/FEA solver for structural mechanics and dynamics, with transparent formulations, reproducible V&V and PETSc/MPI large-scale solving"
readmeQualityOk: true
url: "https://github.com/emptiesvoid-cloud/QF_solver"
homepage: "https://qfsolver.org/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [62, 38]
topics: ["computational-mechanics", "fea", "fem", "finite-element-analysis", "mpi", "nonlinear-fem", "petsc", "python", "scientific-computing", "solid-mechanics"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-08-10T12:23:20Z"
lastCommitAt: "2026-12-23T10:43:21Z"
lastReleaseAt: "2026-11-08T13:33:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 53
maintainers: ["emptiesvoid-cloud", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/446f18f0ac4fd96a4051798c3ad7a0fdec60810023f046ca93034efa0e831d0e/emptiesvoid-cloud/QF_solver"
discussionCount: 1
---

# QF Solver

**Open-source finite element analysis for computational structural mechanics in Python**

QF Solver computes displacements, stresses, natural modes and time histories from a structural model. You can follow a load from its definition in JSON through numerical integration, sparse assembly and the linear or nonlinear solve to the reactions at the supports. The same Python interface lets you inspect the mesh, check whether a method applies and trace a result back to its inputs.

**QF Solver 0.3.0 is a bounded release for engineering-method development, research and reproducible verification.** The examples below show how to read the evidence for a particular calculation. They also show where a converged solution can give a poor approximation.

[Install](#installation) · [First model](#first-model) · [Elements](#element-library) · [Analyses](#analysis-methods) · [Results](#results-and-diagnostics) · [Verification](#numerical-verification) · [Reports](#scientific-reports) · [Citation](#citation-and-contributions)
