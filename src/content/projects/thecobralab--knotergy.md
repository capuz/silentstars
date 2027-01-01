---
repo: "TheCOBRALab/Knotergy"
name: "Knotergy"
description: "Gibbs free energy evaluator for pseudoknotted RNA secondary structures"
readmeQualityOk: true
url: "https://github.com/TheCOBRALab/Knotergy"
homepage: "https://thecobralab.com/"
language: "C++"
languages: ["C++"]
languagePcts: [98]
topics: ["bioinformatics", "cmake", "cxx", "evaluation", "pseudoknot", "rna", "rna-secondary-structure", "viennarna", "gibbs-free-energy", "energy-calculator"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2025-05-09T03:41:00Z"
lastCommitAt: "2027-01-01T11:38:26Z"
lastReleaseAt: "2026-12-15T22:10:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 81
maintainers: ["PointlessUser"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3e95e20b478a6f6c518dd70f1a26882c0606c1faa27c2fe2463f01a61a01e89/TheCOBRALab/Knotergy"
---

# Knotergy: Pseudoknotted RNA Secondary Structure Energy Evaluator

> **Compute Gibbs free energy for RNA secondary structures, including pseudoknots**

Knotergy is a **C++ bioinformatics tool** for calculating the **Gibbs free energy (ΔG)** of RNA secondary structures, **including pseudoknots**.\
For non-pseudoknotted motifs, it uses the energy functions of [ViennaRNA](https://www.tbi.univie.ac.at/RNA/), or the parameters and rules of [RNAstructure](https://rna.urmc.rochester.edu/RNAstructure.html)'s `efn2`.\
Pseudoknots use the Dirks-Pierce model (DP09 parameters by default). Modified bases such as m6A and pseudouridine are supported.

## System Requirements

### Supported Operating Systems

- **Linux (64-bit)**
- **macOS (64-bit)**

## Install Knotergy via Conda

```
conda install cobralab::knotergy
conda activate
```

## Instructions to compile Knotergy locally

### Software Requirements

- **CMake** ≥ 3.15

---

## 1. Install CMake

Knotergy requires **CMake ≥ 3.15**.

If you have it installed, check your current version:

```bash
cmake --version
```

## How to install

### Linux

```bash
sudo apt update
sudo apt install cmake
```
