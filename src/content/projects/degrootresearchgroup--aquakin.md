---
repo: "DeGrootResearchGroup/aquakin"
name: "aquakin"
description: "Differentiable reaction kinetics for water and wastewater treatment in Python. Define models in YAML (ASM1/2d/3, ADM1, ozonation, UV/H₂O₂ and more), simulate reactors and whole plants like BSM1/BSM2 with JAX and Diffrax stiff solvers, and get exact gradients for calibration, sensitivity analysis and experiment design."
readmeQualityOk: true
url: "https://github.com/DeGrootResearchGroup/aquakin"
homepage: "https://aquakin.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["activated-sludge", "adm1", "asm1", "bsm1-plant", "differentiable-programming", "jax", "ode-solver", "parameter-estimation", "python", "reaction-kinetics"]
stars: 5
forks: 1
openIssues: 48
closedIssues: 426
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-05-29T14:19:15Z"
lastCommitAt: "2026-12-12T18:26:41Z"
lastReleaseAt: "2026-12-12T14:14:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 72
maintainers: ["ctdegroot", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/83b07fb65e944b11ce3b1734326cb0154b48c1d0b3d9b5adc20e16ad59e882e3/DeGrootResearchGroup/aquakin"
---

# aquakin

**Differentiable reaction kinetics for water and wastewater treatment.**

`aquakin` simulates the chemistry and biology of aqueous systems — from a
single ozonation batch test to a whole wastewater treatment plant. You write a
reaction model in a short YAML file (or pick one of the shipped models), and
aquakin compiles it to fast [JAX](https://github.com/jax-ml/jax) code solved by
the stiff integrators of [Diffrax](https://github.com/patrick-kidger/diffrax).
Because every solve is differentiable, the same model can be fitted to data,
screened for sensitivity, and used to design the next experiment.
