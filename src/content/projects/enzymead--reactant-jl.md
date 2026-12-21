---
repo: "EnzymeAD/Reactant.jl"
name: "Reactant.jl"
description: "Optimize Julia Functions With MLIR and XLA for High-Performance Execution on CPU, GPU, TPU and more."
readmeQualityOk: true
url: "https://github.com/EnzymeAD/Reactant.jl"
homepage: "https://enzymead.github.io/Reactant.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 403
forks: 88
openIssues: 360
closedIssues: 710
watchers: 9
contributors: 80
recentReleases: 0
createdAt: "2024-04-06T23:14:27Z"
lastCommitAt: "2026-12-21T13:40:24Z"
lastReleaseAt: "2024-11-14T18:00:41Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 90
undervaluedScore: 37
maintainers: ["wsmoses", "Pangoraw", "mofeing"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a54490f27065d025503a9fe38a581cbd7cbc72a61f274197547495cf1e7f176/EnzymeAD/Reactant.jl"
---

# Reactant.jl

Reactant takes Julia function and compile it into MLIR and run fancy optimizations on top of it, including using EnzymeMLIR for automatic differentiation, and create relevant executables for CPU/GPU/TPU via XLA. It presently operates as a tracing system. Compiled functions will assume the same control flow pattern as was originally taken by objects used at compile time, and control flow (e.g. if, for) as well as any type instabilities will be removed. The benefits of this approach is immediately making all such code available for advanced optimization with little developer effort. This system and corresponding semantics is subject to change to a (potentially partial) source rewriter in the future.

Reactant provides two new array types at its core, a ConcreteRArray and a TracedRArray. A ConcreteRArray is an underlying buffer to whatever device data you wish to store and can be created by converting from a regular Julia Array.

```julia
using Reactant

julia_data = ones(2, 10)
reactant_data = Reactant.to_rarray(julia_data)
```
