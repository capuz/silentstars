---
repo: "labicon/DRCC-MPC"
name: "DRCC-MPC"
description: "Official code repository for \"Integrating Predictive Motion Uncertainties with Distributionally Robust Risk-Aware Control for Safe Robot Navigation in Crowds\""
readmeQualityOk: true
url: "https://github.com/labicon/DRCC-MPC"
homepage: "https://arxiv.org/abs/2403.05081"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [98]
topics: ["crowd-navigation", "safe-control", "trajectory-prediction"]
stars: 36
forks: 3
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2024-03-03T08:44:33Z"
lastCommitAt: "2026-12-01T09:03:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 34
maintainers: ["kh-ryu"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a8aba517f021f44adcebe239113fc9f399eacf17a2fbd9a1a820af0e3da5b10/labicon/DRCC-MPC"
---

# DistributionallyRobust.jl

This is official code repository of "Integrating Predictive Motion Uncertainties with Distributionally Robust Risk-Aware Control for Safe Robot Navigation in Crowds".  
This code is based on code of "Risk Sensitive Sequential Action Control" (MIT License) [RSSAC code](https://github.com/StanfordMSL/RiskSensitiveSAC.jl).

## Installation
Tested on Julia 1.7.3 & Python 3.6   
This is summary for installing all submodules and dependencies.

### Cloning
Clone the submodules when cloning this repository. Submodules included in this repository is   
- Trajectron-plus-plus
- CrowdNav
- Python-RVO2

```
git clone --recurse-submodules <repository cloning URL>
```

### Environment Setup
Since Trajectron-plus-plus module is based on python 3.6, which is bit outdated, we recommend to use conda environment for environment setup.   
First, create conda environment and install dependencies for Trajectron++.  
```
conda create --name [your conda environment name] python=3.6 -y
conda activate [your conda environment name]
cd Trajectron-plus-plus
pip install -r requirements.txt
```
