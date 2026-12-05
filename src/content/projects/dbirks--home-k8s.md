---
repo: "dbirks/home-k8s"
name: "home-k8s"
description: "GitOps repo for my home Kubernetes cluster"
readmeQualityOk: true
url: "https://github.com/dbirks/home-k8s"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["homelab", "kubernetes", "flux", "gitops", "talos"]
stars: 5
forks: 0
openIssues: 113
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-04-13T03:05:53Z"
lastCommitAt: "2026-12-05T19:37:31Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 63
maintainers: ["dbirks", "fluxcdbot"]
openGraphImageUrl: "https://opengraph.githubassets.com/3118cbf7c98b0831f3d22183e15258a362710dbb1cd1dbc6d99a7fa07a58fae4/dbirks/home-k8s"
---

# home-k8s

Single-node k8s cluster running on Talos Linux.

## Current setup

Running Talos v1.12.6.

### Hardware

- 256GB SSD as install disk
- NVIDIA GPU (Blackwell) with open-source GPU drivers

### Talos install image

Factory image with NVIDIA open driver support:

```
factory.talos.dev/installer/036d341b186bfa76a1c0a545125bbd667908a09a50dfe5e7ab32cc93901b84a2:v1.12.6
```

Schematic uses `nvidia-open-gpu-kernel-modules` (required for RTX 50-series/Blackwell GPUs - the proprietary `nonfree-kmod-nvidia` does not support them).

Schematic config: `talos-nvidia-schematic.yaml`

Docs:
- https://www.talos.dev/v1.12/learn-more/image-factory/
- https://factory.talos.dev/
- https://www.talos.dev/v1.12/talos-guides/configuration/nvidia-gpu/

## Install process (April 2026)

### 1. Download the ISO

The ISO is built via Talos Image Factory with NVIDIA extensions baked in.
