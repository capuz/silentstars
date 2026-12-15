---
repo: "SMTG-Bham/TurboMACE"
name: "TurboMACE"
description: "Fast standalone inference engine for MACE interatomic potentials (CPU, CUDA, Metal)"
readmeQualityOk: true
url: "https://github.com/SMTG-Bham/TurboMACE"
homepage: "https://turbomace.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [63]
stars: 48
forks: 5
openIssues: 129
closedIssues: 350
watchers: 0
contributors: 11
recentReleases: 2
createdAt: "2026-10-27T01:29:41Z"
lastCommitAt: "2026-12-15T16:57:58Z"
lastReleaseAt: "2026-12-12T00:38:47Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 42
maintainers: ["osoulas", "gehsmith1996", "bjmorgan"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5d3293d59c9567be0ec4cbda8838a3d0135480920bb99fb22dc8d5abde37068/SMTG-Bham/TurboMACE"
---

# TurboMACE

TurboMACE evaluates the energy, forces and stress of trained [MACE](https://github.com/ACEsuit/mace) interatomic potentials. Its C++ engine runs on CPUs, NVIDIA GPUs, Apple GPUs and experimental AMD HIP devices. See [backend capabilities](https://turbomace.readthedocs.io/en/latest/reference/capabilities.html) to check support for a particular workflow.

## Install

Install from PyPI with Python 3.10–3.14:

```bash
pip install "turbomace[export]"
```

The wheels run on the CPU or NVIDIA CUDA (compute capability 8.0 or newer) on Linux x86_64, and on the CPU or Metal on Apple Silicon macOS. CUDA uses the CUDA 13 libraries of PyPI's default PyTorch, which the `export` extra installs, and needs an NVIDIA driver for CUDA 13 (580 or newer). With a CUDA 12 build of PyTorch, add the CUDA 12 engine with `pip install "turbomace[export,cuda12]"`. For AMD HIP, older NVIDIA GPUs or LAMMPS on the GPU, [build from source](https://turbomace.readthedocs.io/en/latest/getting-started/installation.html#build-from-source).
