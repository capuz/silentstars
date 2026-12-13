---
repo: "danielzmbp/remag"
name: "remag"
description: "Recovery of eukaryotic genomes using contrastive learning. A specialized metagenomic binning tool designed for recovering high-quality eukaryotic genomes from mixed prokaryotic-eukaryotic samples."
readmeQualityOk: true
url: "https://github.com/danielzmbp/remag"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["binning", "eukaryotes", "metagenomics"]
stars: 31
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-14T14:49:25Z"
lastCommitAt: "2026-12-13T19:18:47Z"
lastReleaseAt: "2025-10-17T11:42:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["danielzmbp", "daniel-gomezperez"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e99931ff4481f8543496b6d07114ba5f01def7e8ba3f672ff20c764be39b1f1/danielzmbp/remag"
---

# REMAG

**R**ecovery of **E**ukaryotic **M**etagenome-**A**ssembled **G**enomes from mixed prokaryotic–eukaryotic metagenomes. REMAG uses non-contrastive self-supervised learning with Barlow Twins to learn contig embeddings from sequence composition and optional read coverage.

[Installation](#installation) · [Quick Start](#quick-start) · [Usage](#usage) · [Common Options](#common-options) · [How It Works](#how-it-works) · [Output](#output) · [Troubleshooting](#troubleshooting) · [Citation](#citation)

## Installation

Requires Python 3.10+ and `miniprot` on `PATH` (not needed for `--filter-only`). The HyenaDNA classifier and marker gene database are included.

### Conda (recommended)

```bash
conda create -n remag -c conda-forge -c bioconda remag
conda activate remag
```

### PyPI

Install miniprot separately, for example with Conda:

```bash
conda create -n remag -c conda-forge -c bioconda python=3.11 pip miniprot
conda activate remag
python -m pip install remag
```

To install from source instead, run `python -m pip install .` in a clone of this repository.
