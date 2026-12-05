---
repo: "cmu-roboarch/rtrbench"
name: "rtrbench"
description: "A Benchmark Suite for Real-Time Robotics"
readmeQualityOk: true
url: "https://github.com/cmu-roboarch/rtrbench"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["benchmark", "real-time", "robotics"]
stars: 15
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2022-04-20T19:52:22Z"
lastCommitAt: "2026-12-05T19:36:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 35
maintainers: ["bakhshalipour"]
openGraphImageUrl: "https://opengraph.githubassets.com/0624d1cb6d12fe7168c925308e045f97be73097e5664cf5f07842b8a8dceb7d4/cmu-roboarch/rtrbench"
---

# RTRBench 

Real-Time Robotics Benchmark (RTRBench) is a collection of 16 robotic kernels.
The kernels span the entire software pipeline of most autonomous robots.
Complete information on the benchmark suite can be found on [this
page](https://cmu-roboarch.github.io/rtrbench/).

## Highlights
- **Performance:** All kernels are implemented with performance as the main
  objective.
- **Easy to Simulate:** All kernels are easy to simulate with
  microarchitectural simulators (no Python runtime, no inter-process
communications, etc). The kernels communicate the regions of interest with the
simulator.
- **No Dependency Hell:** The kernels use few external libraries and all of
  them are included in the repository (no Boost, no Eigen, etc).

## Requirements
RTRBench uses C++17. The following minimum versions are required to build the
benchmarks:
- GCC 8.0
- Clang 5.0
- Visual Studio 15.8

## Build
Every kernel can be built using the following command:
```
$ make
```

### Build for Performance
To build the kernel for the highest performance, use the following command:
```
$ make performance
```
