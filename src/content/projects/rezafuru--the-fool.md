---
repo: "rezafuru/the-fool"
name: "the-fool"
description: "[IEEE TMC] Official Repository for the paper on FOOL:  Addressing the Downlink Bottleneck in Satellite Computing with Neural Feature Compression"
readmeQualityOk: true
url: "https://github.com/rezafuru/the-fool"
homepage: "https://ieeexplore.ieee.org/document/10897922"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-03-23T15:57:26Z"
lastCommitAt: "2026-12-27T22:17:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 42
maintainers: ["rezafuru"]
openGraphImageUrl: "https://opengraph.githubassets.com/02214a93c9ffd7a339bfcd5fc65f289b260a2fc5ba925932a8d6cbdb11491ca7/rezafuru/the-fool"
---

# FOOL

Official repository for [FOOL: Addressing the Downlink Bottleneck in Satellite Computing with Neural Feature Compression](https://doi.org/10.1109/TMC.2025.3544516).

## Run FOOL

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and run from the repository root.

```sh
uv run prepare.py
uv run run_experiments.py
```

This one-epoch check trains YOLOv8m and FOOL-M, reloads both models and compares detection
before and after compression. Results appear in `work/results/smoke/summary.csv`.

Add `--suite detector` to both commands for full DOTA-v2.0 detector training, `--suite dota`
for FOOL-M, or `--suite all` for the [full experiment set and required inputs](https://github.com/rezafuru/the-fool/blob/HEAD/REPRODUCING.md).

## Architecture

FOOL groups spatially adjacent tiles from an aerial image. An encoder compresses each group
using keypoint information and attention across tiles. A decoder reconstructs the features expected
by the remaining detector layers. The training target comes from a frozen detector prefix.
