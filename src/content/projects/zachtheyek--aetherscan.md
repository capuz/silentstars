---
repo: "zachtheyek/Aetherscan"
name: "Aetherscan"
description: "Breakthrough Listen's first end-to-end production-grade DL pipeline for SETI @ scale"
readmeQualityOk: true
url: "https://github.com/zachtheyek/Aetherscan"
homepage: "https://huggingface.co/zachtheyek/aetherscan"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["seti", "signal-processing", "anomaly-detection", "radio-astronomy", "data-methods", "deep-learning", "machine-learning", "technosignatures"]
stars: 5
forks: 1
openIssues: 49
closedIssues: 237
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-01T18:47:12Z"
lastCommitAt: "2026-12-26T20:19:05Z"
lastReleaseAt: "2026-08-27T12:26:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 64
maintainers: ["zachtheyek", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1030502300/b41c73ca-d001-4412-a673-ce9f93b9d993"
discussionCount: 2
---

Breakthrough Listen's first end-to-end production-grade deep learning pipeline for SETI @ scale

---

## Overview

Aetherscan is a deep learning pipeline for detecting anomalies in radio spectrograms with technosignature-like characteristics. It combines a beta-VAE (for dimensionality reduction/feature extraction) with a Random Forest ensemble (for candidate detection), trained on ~30m unique cadence snippets using a composite loss that balances reconstruction, KL divergence, and true/false clustering. The pipeline is designed with performance in mind, by default running single-node distributed training & inference, using zero-copy parallelism during pre- and post-processing.

The model architecture is based on [Ma et al. 2023](https://arxiv.org/abs/2301.12670) ("_A deep-learning search for technosignatures from 820 unique stars_"), extending the research prototype into a production-ready system capable of near real-time inference.

---
