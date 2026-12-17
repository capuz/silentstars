---
repo: "pyg-team/pyg-lib"
name: "pyg-lib"
description: "Low-Level Graph Neural Network Operators for PyG"
readmeQualityOk: true
url: "https://github.com/pyg-team/pyg-lib"
homepage: "https://pyg-lib.readthedocs.io"
language: "C++"
languages: ["C++", "Python", "Cuda"]
languagePcts: [51, 29, 20]
topics: ["deep-learning", "pytorch", "graph-convolutional-networks", "geometric-deep-learning", "graph-neural-networks"]
stars: 244
forks: 68
openIssues: 21
closedIssues: 49
watchers: 22
contributors: 25
recentReleases: 0
createdAt: "2022-03-26T21:13:08Z"
lastCommitAt: "2026-12-17T22:55:51Z"
lastReleaseAt: "2026-09-04T16:45:32Z"
status: "thriving"
tags: ["needs_contributors", "community_hub"]
healthScore: 87
undervaluedScore: 32
maintainers: ["akihironitta", "dependabot[bot]", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e5b63f77085e2298570ae4c2d612a1b110178596888c3ba28001ab7f39ebe70/pyg-team/pyg-lib"
discussionCount: 21
---

# pyg-lib

## Installation

We provide pre-built Python wheels for all major OS/PyTorch/CUDA
combinations, see [here](https://data.pyg.org/whl). Each wheel uses CPython's
stable ABI and supports CPython 3.11 through 3.15. On macOS and Windows,
CPython 3.15 requires PyTorch 2.14 or newer. CI checks every repaired wheel
with `abi3audit --strict` and tests it on each supported CPython version.

To install the wheels, simply run

```
pip install pyg-lib -f https://data.pyg.org/whl/torch-${TORCH}+${CUDA}.html
```

where

- `${TORCH}` should be replaced by either `2.13.0`, `2.14.0`, `2.15.0`, or `2.16.0`
- `${CUDA}` should be replaced by either `cpu`, `cu130`, `cu132`, `cu134`, or `cu135`

The following combinations are supported:

| PyTorch 2.16 | `cpu` | `cu132` | `cu134` | `cu135` |
| ------------ | ----- | ------- | ------- | ------- |
| **Linux**    | ✅    | ✅      | ✅      | ✅      |
| **Windows**  | ✅    | ✅      | ✅      | ✅      |
| **macOS**    | ✅    |         |         |         |
