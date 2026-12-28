---
repo: "Wangzq-A/Seismic-MVCC"
name: "Seismic-MVCC"
description: "Open-source multi-view contrastive learning framework for unsupervised seismic facies analysis and reproducible seismic interpretation research."
readmeQualityOk: true
url: "https://github.com/Wangzq-A/Seismic-MVCC"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-03T06:56:39Z"
lastCommitAt: "2026-12-28T07:59:10Z"
lastReleaseAt: "2026-09-06T07:15:00Z"
status: "thriving"
tags: []
healthScore: 65
undervaluedScore: 13
maintainers: ["Wangzq-A"]
openGraphImageUrl: "https://opengraph.githubassets.com/b750c6be2c1a59556a30978c798f3c118a15e05977ff4e3f72989b83de874ea7/Wangzq-A/Seismic-MVCC"
---

# Seismic-MVCC

Official PyTorch implementation of:

**An End-to-End Multi-View Contrastive Clustering Framework for Unsupervised Seismic Facies Analysis**

Zhiqiang Wang, Chengyun Song*, Long Han, Yaojun Wang

## Overview

Unsupervised seismic facies analysis characterizes lateral depositional variations directly from 3D seismic attributes without labeled training data. Existing unsupervised methods often inspect isolated traces or small local neighborhoods, missing broader structural context, or apply 3D convolutions to local 3D patches at high computational and memory cost. Furthermore, two-stage workflows that decouple feature extraction from post-hoc clustering can produce embeddings poorly aligned with cluster boundaries.

To address these limitations, we propose an end-to-end **Multi-View Contrastive Clustering (MVCC)** framework:

- **Multi-View Orthogonal Input Representation**: Extracts orthogonal inline, crossline, and time-slice patches ($32 \times 32$, with $2r_s + 1 = 5$ adjacent slices at $r_s = 2$) across $C = 10$ seismic attributes, preserving 3D structural information while avoiding dense 3D volumetric convolutions.
