---
repo: "VisualGeometryToolkit/LocalOptimizationDoneRight.jl"
name: "LocalOptimizationDoneRight.jl"
description: "Robust Local Optimization Done Right (ACCV 2026): separating RANSAC hypothesis selection from refinement. A profile-marginal score selects the inlier partition and sets the LO loss width; joint half-quadratic LO is the most consistent strategy, cutting PhotoTourism essential-matrix error from 2.23 to 1.58 degrees."
readmeQualityOk: true
url: "https://github.com/VisualGeometryToolkit/LocalOptimizationDoneRight.jl"
homepage: "https://localoptimizationdoneright.github.io"
language: "Julia"
languages: ["Julia", "TeX"]
languagePcts: [62, 24]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-15T16:11:59Z"
lastCommitAt: "2026-12-01T21:45:32Z"
lastReleaseAt: "2026-11-21T02:13:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 68
maintainers: ["prittjam", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd7ec147f14e4f50737de9283adcd05d6b9803a8b172b60a5720b9edaa1319fe/VisualGeometryToolkit/LocalOptimizationDoneRight.jl"
---

# LocalOptimizationDoneRight.jl

LocalOptimizationDoneRight provides the local optimizers of the ACCV 2026 paper
[Robust Local Optimization Done Right](https://arxiv.org/abs/2610.05743)
(James Pritts and Kevin Köser): half-quadratic lifts, graduated non-convexity,
Student-t + uniform reweighting and PoseLib's truncated refiners, for the
refinement step of a RANSAC. Each one implements VisualGeometryToolkitCore's
local-optimization contract, so it composes with any scorer in
VisualGeometryToolkitEstimation's finds (`solve(problem, Ransac(; scoring,
local_optimization_strategy))`).

## Installation

The package requires Julia 1.13 or later. The example below also loads the
packages it composes with:

```julia-repl
pkg> add LocalOptimizationDoneRight VisualGeometryToolkitEstimation VisualGeometryToolkitCore
```

## Example

The paper's recipe, Student-t + uniform selection and Welsch half-quadratic
refinement at its cross-validated efficiency constant, on a synthetic two-view scene:
