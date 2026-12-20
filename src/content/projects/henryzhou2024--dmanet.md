---
repo: "HenryZhou2024/DMANet"
name: "DMANet"
description: "ICML2026"
readmeQualityOk: true
url: "https://github.com/HenryZhou2024/DMANet"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-27T05:41:53Z"
lastCommitAt: "2026-12-20T09:38:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 12
maintainers: ["HenryZhou2024"]
openGraphImageUrl: "https://opengraph.githubassets.com/6aa9626a38a938db3f2495a5136c90ae3ea679e6196cb94fcdaefbbfa84902a4/HenryZhou2024/DMANet"
---

Anti-Aliasing Matters: A Dynamic Network for Time Series Forecasting



This repository is the official PyTorch implementation of our paper **"Anti-Aliasing Matters: A Dynamic Network for Time Series Forecasting"**, accepted at **ICML 2026**.

## Overview

DMANet is a dynamic multi-scale anti-aliasing network for long-term time series forecasting. The key idea is to address the aliasing issue caused by downsampling in the time domain — a common yet overlooked problem in existing multi-scale forecasters. DMANet applies frequency-domain anti-aliasing masks before each downsampling operation, and fuses multi-scale representations via learnable interpolation weights, achieving strong performance across diverse forecasting benchmarks.

## Overall Architecture



## Key Results



## Platform

- NVIDIA 3090 24GB GPU, PyTorch 1.13, Python 3.9

## Getting Started

### 1. Installation

```bash
pip install -r requirements.txt
```
