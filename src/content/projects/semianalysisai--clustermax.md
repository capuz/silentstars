---
repo: "SemiAnalysisAI/ClusterMAX"
name: "ClusterMAX"
description: "tooling to support clustermax.ai, the industry standard rating system for neoclouds | 为新型 GPU 云服务商（Neocloud）的行业标准评级体系 clustermax.ai 提供支持的工具"
readmeQualityOk: true
url: "https://github.com/SemiAnalysisAI/ClusterMAX"
homepage: "http://clustermax.ai/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [76, 22]
topics: ["neocloud", "neocloud-security", "semianalysis", "clustermax"]
stars: 47
forks: 10
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 13
recentReleases: 1
createdAt: "2026-08-26T02:21:34Z"
lastCommitAt: "2026-12-01T08:06:27Z"
lastReleaseAt: "2026-11-03T13:33:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 42
maintainers: ["aliencaocao", "JordanNanos", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8fd5c6e4fa0bb293872313410b14b73defc6ecac216c5d14b2c324c74fa2d22/SemiAnalysisAI/ClusterMAX"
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
