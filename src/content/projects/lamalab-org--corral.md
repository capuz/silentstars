---
repo: "lamalab-org/corral"
name: "corral"
description: "A framework for the science of agents and agents for science"
readmeQualityOk: true
url: "https://github.com/lamalab-org/corral"
homepage: "https://lamalab-org.github.io/corral"
language: "Python"
languages: ["Python"]
languagePcts: [71]
stars: 24
forks: 1
openIssues: 29
closedIssues: 92
watchers: 1
contributors: 18
recentReleases: 0
createdAt: "2024-11-04T04:37:13Z"
lastCommitAt: "2027-01-02T10:42:04Z"
lastReleaseAt: "2026-04-20T07:35:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 62
maintainers: ["n0w0f", "MrtinoRG", "imandal98"]
openGraphImageUrl: "https://opengraph.githubassets.com/c59c9313b1e0346ea74b2e2a185205975d7a3c1edcb702f59ef7a41fe2b9d053/lamalab-org/corral"
---

# Corral: Scientific Agent Benchmark

A comprehensive benchmarking framework for evaluating AI agents on science tasks. The system provides standardized environments, tools, and evaluation metrics to test agent performance across diverse materials science challenges.

The [corral-paper repository](https://github.com/lamalab-org/corral-paper) contains the manuscript, figure scripts and instructions for rebuilding the figures from the public datasets.

## 🚀 Quick Start: Run One Task from One Environment

The shortest useful Corral run does not need `CorralRunner`, trials, scoring,
or report generation. `corral run` executes one independent task using
the `execute_task` function in `run.py`.

You need Python 3.11 or newer for SampleMath, [`uv`](https://docs.astral.sh/uv/),
and a model API key such as `OPENAI_API_KEY`. Clone the
repository and install SampleMath together with the framework:

```bash
git clone https://github.com/lamalab-org/corral.git
cd corral/tasks/samplemath
uv sync
```

Run one task with one agent and model:

```bash
uv run corral run \
  --agent tool-calling \
  --environment samplemath \
  --task task1 \
  --model openai/gpt-5.6
```
