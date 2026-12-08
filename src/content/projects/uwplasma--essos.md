---
repo: "uwplasma/ESSOS"
name: "ESSOS"
description: "e-Stellarator Simulation and Optimization Suite"
readmeQualityOk: true
url: "https://github.com/uwplasma/ESSOS"
homepage: "https://essos.readthedocs.io/en/latest/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["autograd", "fusion", "jax", "optimization"]
stars: 20
forks: 6
openIssues: 5
closedIssues: 9
watchers: 1
contributors: 13
recentReleases: 3
createdAt: "2024-06-03T08:52:16Z"
lastCommitAt: "2026-12-08T12:46:40Z"
lastReleaseAt: "2026-09-28T14:10:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 73
maintainers: ["rogeriojorge", "gftd13"]
openGraphImageUrl: "https://opengraph.githubassets.com/03f382649cf95e2eb8cc9ff940cf7739ac9a351d7fa80ad1905ab1c6a2ce0156/uwplasma/ESSOS"
discussionCount: 1
---

# ESSOS

ESSOS optimizes stellarator coils and traces charged particles and field lines
in their fields, in JAX. It computes Biot-Savart fields from coils, reads VMEC
equilibria and Boozer spectra, traces guiding centres, full orbits and field
lines with Monte Carlo collisions, and counts alpha-particle losses. Coil
objectives and adaptive tracing support `jax.grad`, and the same code runs on a
laptop CPU, a GPU or several nodes. Documentation:
[essos.readthedocs.io](https://essos.readthedocs.io).

## Install

```sh
git clone https://github.com/uwplasma/ESSOS.git && cd ESSOS
pip install .
python -m essos.doctor     # machine, installed stack, devices and a short self-test
```

The clone also holds the examples and their input files. Python 3.10 or later;
the full-orbit collision model needs 3.11. Three features need an extra:

```sh
pip install '.[booz]'            # BOOZ_XFORM transform for essos.boozer
pip install '.[multiobjective]'  # MultiObjectiveOptimizer (optuna, plotly)
pip install '.[vmex]'            # examples that build VMEX equilibria
```
