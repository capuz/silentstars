---
repo: "EnzymeAD/ReactantNitro.jl"
name: "ReactantNitro.jl"
description: "Reactant-first training for Lux models: declare the experiment, compile once, train without boilerplate."
readmeQualityOk: true
url: "https://github.com/EnzymeAD/ReactantNitro.jl"
homepage: "https://enzymead.github.io/ReactantNitro.jl/dev"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["enzyme", "julia", "lux", "machine-learning", "ml", "reactant", "xla", "mcp", "repl", "revise"]
stars: 28
forks: 1
openIssues: 5
closedIssues: 10
watchers: 1
contributors: 14
recentReleases: 10
createdAt: "2026-09-16T12:03:13Z"
lastCommitAt: "2026-12-10T14:54:15Z"
lastReleaseAt: "2026-10-08T00:19:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 47
maintainers: ["csvance", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/99dbf7cb54d4d36303b5054df1eca76bed3db1b5d0bc572ab75fa3b77e693786/EnzymeAD/ReactantNitro.jl"
---

## Overview

ReactantNitro is a training framework for Julia, built on [Reactant.jl](https://github.com/EnzymeAD/Reactant.jl)
and [Lux.jl](https://github.com/LuxDL/Lux.jl). The model is an ordinary Lux model, every compiled
program is Reactant, and XLA runs it. You write the experiment as a struct plus a handful of hooks;
the framework supplies the compiled programs, the device transfers, the optimizer, the schedules,
checkpointing, and the run's lifecycle. Training and serving both stay in Julia, from the first
`train!` to the exported [bundle](https://enzymead.github.io/ReactantNitro.jl/dev/export/).

The design follows PyTorch Lightning, adapted to Reactant. Beyond a training loop, a Reactant-first
stack needs control over when XLA compiles and what the tracer walks, device memory freed after each
batch instead of when the host GC runs, and binding by name between loaders, hooks, schedules and
optimizer rules. On top of those it supplies what Lightning does: gradient accumulation, phases,
schedules, checkpoint and resume, logging, and export, plus sharpness-aware minimization (SAM).
