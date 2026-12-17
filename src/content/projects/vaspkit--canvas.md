---
repo: "vaspkit/canvas"
name: "canvas"
description: "An integrated framework for atomistic simulations with classical and machine-learning potentials"
readmeQualityOk: true
url: "https://github.com/vaspkit/canvas"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-16T02:29:33Z"
lastCommitAt: "2026-12-17T05:26:00Z"
lastReleaseAt: "2026-12-17T05:31:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["vaspkit"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b05391771836ae2959898dbbd9a2f32c9282b125afe5b166593309d93a9b258/vaspkit/canvas"
---

# CANVAS

**Version 1.0.1** (2026-12-17)

CANVAS is a Python framework for atomistic simulations and materials property
calculations with classical and machine-learning interatomic potentials. A
common interface supplies energies, forces and, where available, stresses.
Tasks specify the structure, constraints and reference states. Workflows can
pass relaxed structures, force constants and trajectories to downstream tasks
and reuse compatible results.

The base installation includes native simulation engines and classical
potential evaluators and six machine-learning backends. It runs without ASE,
LAMMPS or GPUMD. Some examples use these packages for comparison or analyze
externally generated data. Machine-learning backends require compatible local
model files.

## Installation

From the repository root, create a Python 3.10–3.12 environment and install
the package. A fresh environment avoids conflicts with independently
installed model-provider packages.

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install .
canvas --version
canvas --help
```
