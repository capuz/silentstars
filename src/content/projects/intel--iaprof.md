---
repo: "intel/iaprof"
name: "iaprof"
description: "AI/GPU flame graph"
readmeQualityOk: true
url: "https://github.com/intel/iaprof"
language: "C++"
languages: ["C++"]
languagePcts: [74]
topics: ["flamegraph", "performance", "gpu"]
stars: 263
forks: 10
openIssues: 0
closedIssues: 2
watchers: 8
contributors: 6
recentReleases: 0
createdAt: "2025-04-28T20:04:07Z"
lastCommitAt: "2026-12-16T16:22:57Z"
lastReleaseAt: "2025-05-01T19:22:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 26
maintainers: ["bkammerd"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcf7e832c194f5002b9ae0a2b2a6eb6f5973f30e5d9f0ffd96f7cd15c23c7d29/intel/iaprof"
---

# AI Flame Graphs

## Introduction

> **Note:** This version targets Xe-family consumer and data center GPUs. If you
> were using `iaprof` on the Intel® Tiber™ AI Cloud with a PVC device, see the
> [`tiber`](https://github.com/intel/iaprof/tree/tiber) tag.

This tool collects profiles of Intel GPU performance based on hardware sampling and
generates visualizations from the results: AI flame graphs and subsecond-offset heatmaps.

It combines [EU stalls](https://www.intel.com/content/www/us/en/docs/gpa/user-guide/2022-4/gpu-metrics.html),
CPU stacks, and GPU kernel information to link CPU code to GPU performance metrics.
The resulting profile output can be consumed by external tools to generate
visualizations such as:
1. [Flame Graphs](https://www.brendangregg.com/blog/2024-10-29/ai-flame-graphs.html)
2. [FlameScope](https://www.brendangregg.com/blog/2018-11-08/flamescope-pattern-recognition.html)-style subsecond-offset heatmaps
