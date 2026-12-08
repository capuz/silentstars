---
repo: "arademaker/vizagrams"
name: "vizagrams"
description: "A visualization library for Lean"
readmeQualityOk: true
url: "https://github.com/arademaker/vizagrams"
language: "Lean"
languages: ["Lean"]
languagePcts: [96]
topics: ["lean4", "visualization"]
stars: 6
forks: 0
openIssues: 9
closedIssues: 15
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2024-10-11T15:13:10Z"
lastCommitAt: "2026-12-08T18:00:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 53
maintainers: ["arademaker"]
openGraphImageUrl: "https://opengraph.githubassets.com/123d77dcdb8b5c1a68f00e55681f5e12206fd02f418b516d7f6a803036d7b3d8/arademaker/vizagrams"
---

# Vizagrams

Vizagrams is a visualization framework that integrates **diagramming**
and **data visualization**, with the goal of providing high
expressiveness with intuitive usability.

The framework implements a diagramming DSL together with a
visualization grammar, thus allowing users to create diagrams by
combining and transforming plots, as well as to create new
visualization specifications using diagram construction operations.

For the original Julia implementation, visit:

https://github.com/davibarreira/Vizagrams.jl

This Lean implementation is still under development. It follows the design described in
Davi Barreira's thesis *Data Visualization from a Category Theory Perspective*: graphical
marks are pairs `(A, θ_A)` with `θ_A : A → 𝕋 (Array Prim)`, diagrams are trees in the free
monad `𝕋`, and rendering is delegated to [Illuminate](https://github.com/leanprover/illuminate),
the library's only dependency.

## Project Structure

The Vizagrams library is organized into the following core modules:
