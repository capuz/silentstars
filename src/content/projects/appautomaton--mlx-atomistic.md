---
repo: "appautomaton/mlx-atomistic"
name: "mlx-atomistic"
description: "Apple Silicon-native molecular dynamics and DFT runtime built on MLX and Metal — the GPU on your Mac, no CUDA or cloud."
readmeQualityOk: true
url: "https://github.com/appautomaton/mlx-atomistic"
homepage: "https://appautomaton.com/mlx-atomistic/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["apple-silicon", "atomistic-simulation", "computational-chemistry", "density-functional-theory", "dft", "gpu", "materials-science", "metal", "mlx", "molecular-dynamics"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-14T21:19:16Z"
lastCommitAt: "2026-12-27T10:39:43Z"
lastReleaseAt: "2026-06-28T03:29:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["benjipeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b20ee8775b2679fc915a88445604add258d426984da0b76a8bac536ddf9d23e/appautomaton/mlx-atomistic"
---

Apple Silicon-native alpha <b>molecular dynamics</b>, <b>DFT</b>,
  built directly on <a href="https://github.com/ml-explore/mlx">MLX</a> and Metal.<br>
  It runs on the GPU in your Mac, with no CUDA, server, or cloud.

---

## What is mlx-atomistic?

**mlx-atomistic is an experimental Apple Silicon-native runtime for molecular dynamics (MD),
density functional theory (DFT), Torch-free ML interatomic potentials, and conformational
sampling**, built directly on Apple's [MLX](https://github.com/ml-explore/mlx)
array framework and Metal kernels. See the [user guides](https://github.com/appautomaton/mlx-atomistic/blob/HEAD/docs/overview.md)
for supported workflows and the [validation results](https://github.com/appautomaton/mlx-atomistic/blob/HEAD/docs/validation-and-performance.md)
for accuracy and performance on tested systems.

`mlx_atomistic` owns trajectory generation and electronic-structure calculations in this
repository. OpenMM, LAMMPS, Quantum ESPRESSO, CP2K, GROMACS, and the source trees under `vendors/`
stay strictly on reference and validation lanes. None of them sits on the MLX runtime path.
