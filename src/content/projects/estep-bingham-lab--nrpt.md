---
repo: "Estep-Bingham-Lab/nrpt"
name: "nrpt"
description: "A JAX-based, NumPyro-compatible implementation of Non-Reversible Parallel Tempering (NRPT)"
readmeQualityOk: true
url: "https://github.com/Estep-Bingham-Lab/nrpt"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-04-30T17:43:58Z"
lastCommitAt: "2026-12-17T22:59:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 47
maintainers: ["miguelbiron", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/76b431012d24a53dd8f1e0acabcc0a74cedc38656320212bd2b17f7482595df4/Estep-Bingham-Lab/nrpt"
---

# `nrpt`

*A JAX-based, NumPyro-compatible implementation of Non-Reversible Parallel Tempering (NRPT)*

**Warning:** `nrpt` is under active development.

## Installation

**Optional**: if you want to run your NumPyro models on an accelerator (GPU/TPU),
make sure to
[install the correct version of JAX](https://jax.readthedocs.io/en/latest/installation.html)
before proceeding. Otherwise, the following will install the default, CPU-only
version of JAX.

Using pip
```bash
pip install automcmc @ git+https://github.com/UBC-Stat-ML/automcmc.git
pip install nrpt @ git+https://github.com/Estep-Bingham-Lab/nrpt.git
```

## Example usage

**Note:** the plot requires the package
[`corner`](https://corner.readthedocs.io/en/latest/).
