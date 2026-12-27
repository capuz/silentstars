---
repo: "Quantum-Chemistry-Group-BNU/XTDDFT"
name: "XTDDFT"
description: "Spin-adapted TD-DFT for open-shell systems"
readmeQualityOk: true
url: "https://github.com/Quantum-Chemistry-Group-BNU/XTDDFT"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 6
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 8
recentReleases: 1
createdAt: "2025-06-26T03:56:44Z"
lastCommitAt: "2026-12-27T15:42:22Z"
lastReleaseAt: "2026-12-23T18:13:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 72
maintainers: ["dilandaer", "whopezx", "JPZhang-JL"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed6d34c257195cad44ef68fcf5a4d6cd40812db636629294f8bab1676d25089e/Quantum-Chemistry-Group-BNU/XTDDFT"
---

# XTDDFT

Spin-adapted time-dependent density functional theory for open-shell systems.
The current development code is on the `main` branch. Response classes are
in `XTDDFT/`, shared numerical helpers are in `utils/`, and runnable
examples are in `examples/`.

[User guide](https://github.com/Quantum-Chemistry-Group-BNU/XTDDFT/blob/HEAD/docs/source/index.md) · [Examples](https://github.com/Quantum-Chemistry-Group-BNU/XTDDFT/blob/HEAD/docs/source/examples/index.md)

## Installation

The package requires Python 3.9 or newer.

Install the CPU version from the repository root.

```bash
pip install -e .
pip install -e ".[test]"       # optional: pytest and geomeTRIC
```

GPU calculations use CuPy and GPU4PySCF. Select the extra matching the
installed CUDA runtime:

```bash
pip install -e ".[gpu-cuda11x]"
# or
pip install -e ".[gpu-cuda12x]"
```

The CUDA version of CuPy, GPU4PySCF, cuTENSOR, and the GPU4PySCF LibXC
extension must be mutually compatible. If the CUDA LibXC wheel is unavailable
for the chosen runtime, install the matching GPU4PySCF LibXC extension from
the GPU4PySCF source tree.
