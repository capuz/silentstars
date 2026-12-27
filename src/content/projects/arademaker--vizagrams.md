---
repo: "arademaker/vizagrams"
name: "vizagrams"
description: "A visualization library for Lean"
readmeQualityOk: true
url: "https://github.com/arademaker/vizagrams"
language: "Lean"
languages: ["Lean"]
languagePcts: [92]
topics: ["lean4", "visualization"]
stars: 6
forks: 1
openIssues: 13
closedIssues: 21
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-10-11T15:13:10Z"
lastCommitAt: "2026-12-27T16:42:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 72
maintainers: ["arademaker"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c57ce5d40a95520a29345974f0079563fb0e1f5c52ea88705620d9fe8a094ca/arademaker/vizagrams"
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
