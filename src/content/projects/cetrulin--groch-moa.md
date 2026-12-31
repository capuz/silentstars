---
repo: "cetrulin/groch-moa"
name: "groch-moa"
description: "This repository contains the implementation of GroCH, iGNGSVM and RCARF, and scripts to run parameter-tuning for the MOA implementation GroCH in an HPC cluster using SLURM."
readmeQualityOk: true
url: "https://github.com/cetrulin/groch-moa"
language: "Java"
languages: ["Java"]
languagePcts: [95]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2021-12-17T09:57:42Z"
lastCommitAt: "2026-12-30T10:08:46Z"
lastReleaseAt: "2026-12-29T09:14:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 75
undervaluedScore: 66
maintainers: ["cetrulin"]
openGraphImageUrl: "https://opengraph.githubassets.com/504e9f786730e9957ded28d60770fcc7b181cc57000518bc105b3d323de979fe/cetrulin/groch-moa"
---

# GroCH - MOA & CapyMOA

MOA 2024.07 and CapyMOA implementation of **GroCH** (Growing Concept History), along with **GNG** (`moa.clusterers.gng`), **ADDM** (dual-ADWIN drift/warning detector), **iGNGSVM**, and **RCARF**.

- Original iGNGSVM paper ([Neurocomputing, 2017](https://www.sciencedirect.com/science/article/pii/S0925231217309852)): [Data-Streams-Online-Classification-WEKA-MOA-Algorithms](https://github.com/cetrulin/Data-Streams-Online-Classification-WEKA-MOA-Algorithms).
- Additional RCARF variants from the PhD thesis *Adaptive Algorithms For Classification On High-Frequency Data Streams: Application To Finance*: [RCARF](https://github.com/cetrulin/RCARF).

## How GroCH Works

GroCH pairs an online base classifier and drift detector with Growing Neural Gas (GNG) topology summaries stored in a grouped Concept History (CH):
