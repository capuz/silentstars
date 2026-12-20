---
repo: "guilyx/realtime-scheduler"
name: "realtime-scheduler"
description: "A C++ implementation of a scheduling simulator"
readmeQualityOk: true
url: "https://github.com/guilyx/realtime-scheduler"
language: "C++"
languages: ["C++"]
languagePcts: [90]
topics: ["cpp", "real-time", "rtos", "scheduling", "simulator"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-09-17T14:54:51Z"
lastCommitAt: "2026-12-20T09:34:49Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 47
maintainers: ["guilyx"]
openGraphImageUrl: "https://opengraph.githubassets.com/a11ca80116e425d11991fd7c0e3503393a7530ff16f04de41e2e05dcc5839384/guilyx/realtime-scheduler"
---

# Real-Time Scheduler

A C++ implementation of a scheduling simulator (very unefficient memory-wise but it's not the point)

## Learn from this project

[docs/LEARNING.md](https://github.com/guilyx/realtime-scheduler/blob/HEAD/docs/LEARNING.md): flashcards on Rate Monotonic vs Deadline Monotonic, the Liu & Layland bound, response-time analysis and preemption, with a real run of this simulator.

## Overview

    

This scheduling simulator is as of now capable of computing schedulability, feasibility of Rate Monotonic Scheduler, as well as compute the schedule and plot it as a Gantt Chart.

```
├── CMakeLists.txt
├── data
│   ├── hello
│   └── rms_test_toto
├── include
│   ├── Helpers.h
│   ├── RateMonotonic.h
│   ├── Simulator.h
│   ├── Task.h
│   └── TaskSet.h
├── LICENSE
├── README.md
└── src
    ├── gantt.py
    ├── main.cpp
    ├── RateMonotonic.cpp
    ├── Simulator.cpp
    ├── Task.cpp
    └── TaskSet.cpp
```
