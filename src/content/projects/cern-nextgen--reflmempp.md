---
repo: "cern-nextgen/reflmempp"
name: "reflmempp"
description: "Experimental data structures with views independent from the memory layout using C++ reflection (P2996 and P3294)"
readmeQualityOk: true
url: "https://github.com/cern-nextgen/reflmempp"
language: "C++"
languages: ["C++"]
languagePcts: [88]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2024-09-03T13:38:41Z"
lastCommitAt: "2026-12-01T09:04:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 38
maintainers: ["jolly-chen"]
openGraphImageUrl: "https://opengraph.githubassets.com/2101df2af8fda18d36ba520ccce2c65a0b20341920fb7ee55a2fe289b8e2a208/cern-nextgen/reflmempp"
---

# ReflMem++

A research project that investigates the usage of [C++ reflection (P2996)](https://www.wg21.link/p2996) and [token injection (P4380)](https://www.wg21.link/p4380) in modifying the memory layout of a data structure, while keeping the same view.

The goal is to have a data structure with a user-friendly interface that is independent of its memory layout. This enables **fast prototyping** of data layouts to optimize memory performance on different kernels and architectures.

Currently we have only implemented conversion of an Array-of-Structures (AoS) with a struct `S` to a Struct-of-Arrays (SoA) and Structure-of-Arrays-of-Arrays (SoAoS), but we plan to include other layouts (e.g., AoSoA).
