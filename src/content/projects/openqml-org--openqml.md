---
repo: "OpenQML-org/OpenQML"
name: "OpenQML"
description: "Open-source Python library for quantum AI research, quantum-classical model training, quantitative finance, and cross-framework circuit conversion."
readmeQualityOk: true
url: "https://github.com/OpenQML-org/OpenQML"
homepage: "https://openqml.org"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["quantitative-finance", "quantum-neural-networks", "tensor-networks", "quantum-finance", "artificial-intelligence", "hybrid-ai", "machine-learning", "quantum-ai", "quantum-algorithms", "quantum-circuits"]
stars: 258
forks: 6
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-10-26T12:44:11Z"
lastCommitAt: "2026-12-29T17:52:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 25
maintainers: ["OpenUSA"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434368267/820c644f-d5bc-47fe-bba9-6da1cc8a2764"
discussionCount: 0
---

# OpenQML

Our long-term goal is to explore artificial general intelligence (AGI) and investigate how quantum information processing can support learning and reasoning. Contributions, issues, and ideas are welcome.

OpenQML (Open Quantum Machine Learning) is a Python library for native quantum-state AI, quantum-classical hybrid deep learning, quantitative finance, and cross-framework quantum programming.

The core install depends only on NumPy, SciPy, `packaging`, and `psutil`. Heavy numerical routines use an optional C99 / OpenMP / SIMD CPU extension, with Triton CUDA and NVIDIA cuQuantum available on Linux GPUs. Subpackages load lazily on first access, so importing `openqml` stays fast even alongside PyTorch, JAX, or Qiskit.

## Installation

```bash
python -m pip install -U openqml
```

Install optional extras for the frameworks or backends you need:
