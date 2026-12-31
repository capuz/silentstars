---
repo: "CoLM-SYSU/OpenBench"
name: "OpenBench"
description: "The Open Source Land Surface Model Benchmarking System"
readmeQualityOk: true
url: "https://github.com/CoLM-SYSU/OpenBench"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 17
forks: 27
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 9
recentReleases: 10
createdAt: "2024-09-24T08:26:28Z"
lastCommitAt: "2026-12-30T11:07:00Z"
lastReleaseAt: "2026-12-23T18:02:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 89
undervaluedScore: 79
maintainers: ["zhongwangwei"]
openGraphImageUrl: "https://opengraph.githubassets.com/bebad5f0a70e2567da68cb70abe2fe64ab858cb14536cb88b1ea7449db20b5cb/CoLM-SYSU/OpenBench"
---

# OpenBench

> Open Source Land Surface Model Benchmarking System

OpenBench is a fully automated, cross-platform framework for benchmarking land
surface models (LSMs) against curated reference datasets. From a single YAML
config it preprocesses model output and references onto a common grid/time
window, computes a consistent metric and score suite, renders publication-ready
comparison figures, and assembles an HTML report — for any number of
variables, models, and references at once.

```bash
pip install colm-openbench
openbench smoke-test   # verify the installed package with bundled sample data
openbench init           # generate openbench.yaml interactively
openbench check openbench.yaml   # validate config + data availability
openbench run   openbench.yaml   # evaluate, plot, report
```

---
