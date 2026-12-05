---
repo: "cmu-roboarch/tartan"
name: "tartan"
description: "The source code for Tartan: Microarchitecting a Robotic Processor."
readmeQualityOk: true
url: "https://github.com/cmu-roboarch/tartan"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 12
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-03-29T22:00:57Z"
lastCommitAt: "2026-12-05T19:36:49Z"
lastReleaseAt: "2024-04-16T17:54:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 26
maintainers: ["bakhshalipour"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c73783d95b02ce3d18c516e48f215c034398e191489427f7039193670b7b350/cmu-roboarch/tartan"
---

# Tartan: Microarchitecting a Robotic Processor 

This repository hosts the source code linked to the research detailed in the following paper presented at the International Symposium on Computer Architecture (ISCA), 2024:

```
@inproceedings{tartan,
  title={Tartan: Microarchitecting a Robotic Processor},
  author={Mohammad Bakhshalipour and Phillip B. Gibbons},
  booktitle={International Symposium on Computer Architecture (ISCA)},
  year={2024}
}
```

## Introduction

The repository encompasses the implementation of Tartan's software and hardware components and includes scripts for result replication. The software components, leveraging x86 assembly, are based on the [RoWild](https://cmu-roboarch.github.io/rowild/) benchmark suite's six end-to-end robotic applications. Hardware components are simulated using the [ZSim](https://github.com/s5z/zsim) architectural simulator.

## Replication Instructions

### Native Execution

To install the software infrastructure on the host machine:

```
git clone https://github.com/cmu-roboarch/tartan.git
./setup.sh
source ${HOME}/.bashrc
```

After installation, execute:

```
./replicate.py
```
