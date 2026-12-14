---
repo: "shr1998/DISpy-public"
name: "DISpy-public"
description: "DISpy: GPU-accelerated DAS surface-wave processing, dispersion picking, and inversion"
readmeQualityOk: true
url: "https://github.com/shr1998/DISpy-public"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ambient-noise", "distributed-acoustic-sensing", "geophysics", "surface-waves"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-08-10T08:48:41Z"
lastCommitAt: "2026-12-14T09:41:59Z"
lastReleaseAt: "2026-12-03T13:25:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 72
undervaluedScore: 50
maintainers: ["shr1998", "DiSpy", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1c8497aaf5e810ed5ad5eddb2f3b7c5f3b5d88268a3c166c9c51b0deee95f0c/shr1998/DISpy-public"
---

# DISpy

DISpy is a PyQt5 desktop application for ambient-noise cross-correlation, surface-wave dispersion imaging, automatic dispersion picking, and shear-wave velocity inversion. The software is designed for DAS / dense-array surface-wave processing workflows and supports GPU acceleration for several computation steps.

Reference data: [Mendeley Data](https://doi.org/10.17632/6stx9wytt9.2).

## Quick Start on a New Windows PC

### 1. Prepare the system

The tested profile requires **Windows x64, 64-bit CPython 3.10, a compatible
NVIDIA GPU and driver, and CUDA Toolkit 12.8**. For a standalone Python
installation, choose the
[64-bit Windows build of Python 3.10](https://www.python.org/downloads/release/python-31011/).
Open a new PowerShell window and confirm that `py -3.10 --version` reports
`Python 3.10.x`. If you use Conda for Python, follow the
[Conda Python setup steps](https://github.com/shr1998/DISpy-public/blob/HEAD/docs/setup/windows-gpu-py310.md#prepare-python-310).
