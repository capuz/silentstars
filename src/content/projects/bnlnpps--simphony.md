---
repo: "BNLNPPS/simphony"
name: "simphony"
description: "GPU-Accelerated Optical Photon Simulation using NVIDIA OptiX"
readmeQualityOk: true
url: "https://github.com/BNLNPPS/simphony"
language: "C++"
languages: ["C++"]
languagePcts: [90]
stars: 11
forks: 6
openIssues: 20
closedIssues: 52
watchers: 4
contributors: 20
recentReleases: 1
createdAt: "2024-07-29T15:32:27Z"
lastCommitAt: "2026-12-05T12:30:41Z"
lastReleaseAt: "2026-10-07T19:56:44Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 91
undervaluedScore: 62
maintainers: ["plexoos", "ggalgoczi"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb72b310584cffef3a8b35fc71801084556d0aebf63c9769935f29d4d23e093b/BNLNPPS/simphony"
---

# Simphony

Simphony is a GPU-accelerated optical photon transport framework that couples
NVIDIA OptiX with Geant4 for detector simulation workflows. It imports GDML
detector geometries, offloads optical photon propagation to NVIDIA GPUs, and
provides example applications for Cerenkov, scintillation, torch-driven, and
file-driven photon transport studies.

The project builds on Simon Blyth's original
[Opticks](https://simoncblyth.bitbucket.io/opticks/) work and adapts that
approach for current OptiX- and Geant4-based simulation workflows.

## Quick start

### Build from source

If CUDA 12.1+, NVIDIA OptiX 8+, a compatible NVIDIA driver, Geant4 11.3+,
CMake 3.22+, and Python 3.10+ are already installed, you can build and test
Simphony directly. OptiX 8.0 requires an R535-or-newer driver; newer OptiX
versions may require newer drivers.

```shell
git clone https://github.com/BNLNPPS/simphony.git
cd simphony
cmake -S . -B build
cmake --build build
ctest --test-dir build
```
