---
repo: "flagos-ai/FlagGems-sglang"
name: "FlagGems-sglang"
description: "FlagGems-sglang is part of FlagOS. It is a high-performance operator library designed for multiple hardware backends."
readmeQualityOk: true
url: "https://github.com/flagos-ai/FlagGems-sglang"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 22
forks: 63
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 60
recentReleases: 1
createdAt: "2026-05-09T01:38:32Z"
lastCommitAt: "2026-12-16T08:11:09Z"
lastReleaseAt: "2026-09-29T03:55:20Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 60
maintainers: ["liuhycs", "c2flowDS", "WhatGhost"]
openGraphImageUrl: "https://opengraph.githubassets.com/86d3df92adb8f4741fc35e020000a1ccdc5eef79c4db491b458425bce976bf6d/flagos-ai/FlagGems-sglang"
---

[English|[中文版](https://github.com/flagos-ai/FlagGems-sglang/blob/HEAD/README_cn.md)] [](https://github.com/flagos-ai/FlagGems-sglang/actions/workflows/basic-ci.yml)

## Introduction

FlagGems-sglang is part of [FlagOS](https://flagos.io/).
FlagGems-sglang is a high-performance operator library designed for multiple hardware backends. It provides optimized implementations of common SGLang operators and supports high-performance inference and deployment for a variety of widely used models.

FlagGems-sglang is a high-performance deep learning operator library implemented using the [Triton programming language](https://github.com/openai/triton) launched by OpenAI.

## Features

- Operators have undergone deep performance tuning
- Triton kernel call optimization
- Flexible multi-backend support mechanism
- Support for common sglang operators (flashinfer-related operators, etc.)

## Quick Installation
### Install Dependencies
```shell
pip install -U scikit-build-core>=0.11 pybind11 ninja cmake
```
### Install FlagGems-sglang
```shell
git clone https://github.com/flagos-ai/FlagGems-sglang.git
cd FlagGems-sglang
pip install  .
```
