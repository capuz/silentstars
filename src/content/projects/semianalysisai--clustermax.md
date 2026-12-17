---
repo: "SemiAnalysisAI/ClusterMAX"
name: "ClusterMAX"
description: "tooling to support clustermax.ai, the industry standard rating system for neoclouds | 为新型 GPU 云服务商（Neocloud）的行业标准评级体系 clustermax.ai 提供支持的工具"
readmeQualityOk: true
url: "https://github.com/SemiAnalysisAI/ClusterMAX"
homepage: "http://clustermax.ai/"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["neocloud", "neocloud-security", "semianalysis", "clustermax"]
stars: 50
forks: 13
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 14
recentReleases: 1
createdAt: "2026-08-26T02:21:34Z"
lastCommitAt: "2026-12-17T22:59:21Z"
lastReleaseAt: "2026-11-03T13:33:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 42
maintainers: ["aliencaocao", "github-actions[bot]", "JordanNanos"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f53ac2ffbeb8fd3875f646d1af263ac56473c61f822b106da769fe778651b13/SemiAnalysisAI/ClusterMAX"
---

# ClusterMAX

**English** | [中文](https://github.com/SemiAnalysisAI/ClusterMAX/blob/HEAD/README_zh.md)

`cmax` is a CLI for auditing GPU cluster configuration, health, and security.

## Quick start

```bash
# Stable
pip install clustermax

# Nightly
pip install --pre -U clustermax

# Run
cmax audit
```

## Where to run

| Command / mode | Run on | Why | When to use |
|---|---|---|---|
| `cmax audit` / `cmax audit security` (`--slurm`) | Slurm login node (or single-node head node running `slurmctld`) | Schedules short `srun` worker steps across GPU nodes and queries the Slurm controller. Running from a compute node triggers a host role warning because it executes inside a job allocation. | Auditing a Slurm cluster, including Slurm on Kubernetes login pods. |
