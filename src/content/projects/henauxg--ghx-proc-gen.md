---
repo: "Henauxg/ghx_proc_gen"
name: "ghx_proc_gen"
description: "2D & 3D procedural generation with WFC/Model synthesis in Rust"
readmeQualityOk: true
url: "https://github.com/Henauxg/ghx_proc_gen"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["algorithms", "bevy-engine", "game-development", "procedural-generation", "wfc"]
stars: 186
forks: 20
openIssues: 1
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2023-11-13T14:58:45Z"
lastCommitAt: "2026-12-29T11:59:12Z"
lastReleaseAt: "2026-10-13T22:06:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 25
maintainers: ["Henauxg"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab281628faf37682b5986a98725bf4ecdaab8444ae8a26b7b8a9a559ab8f595f/Henauxg/ghx_proc_gen"
---

# Ghx Proc(edural) Gen(eneration)

A Rust library for 2D & 3D procedural generation on **square and hex grids** with **Model synthesis/Wave function Collapse**, also available for the [`Bevy`](https://github.com/bevyengine/bevy) engine.

With Model synthesis/Wave function Collapse, **adjacency constraints** are provided as an input to the algorithm, and internally, a solver (AC-4 in this case), will try to generate a solution which satisfies those constraints.

Although it can be applied to do texture synthesis (mainly with bitmaps), `ghx_proc_gen` focuses more on grid-based use-cases such as terrain or structures generation with the following goals of being:
- Fast. As much as possible, the core of the algorithm is implemented to be fast; if and when an API operation may hurt performances, this will be clearly visible.
- Output format agnostic. Models are just numbers in the core algorithm, and how you interpret them in the generator's results is up to you (3d objects, 2d sprites, texts, colors, ...).
- Ergonomic
- Well documented

# Quickstart

```sh
cargo add ghx_proc_gen
```
