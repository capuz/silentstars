---
repo: "NVlabs/gbrl"
name: "gbrl"
description: "Gradient Boosting Reinforcement Learning (GBRL)"
readmeQualityOk: true
url: "https://github.com/NVlabs/gbrl"
homepage: "https://nvlabs.github.io/gbrl/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [37, 37]
stars: 149
forks: 10
openIssues: 0
closedIssues: 10
watchers: 7
contributors: 3
recentReleases: 0
createdAt: "2024-06-02T16:20:40Z"
lastCommitAt: "2026-12-23T10:44:41Z"
lastReleaseAt: "2025-03-22T07:35:34Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 26
maintainers: ["benja263"]
openGraphImageUrl: "https://opengraph.githubassets.com/725caabe91fcb75b74127dd88e588b2c600429ab72e294febb3ce6a99c7af731/NVlabs/gbrl"
---

# Gradient Boosting Reinforcement Learning (GBRL)
GBRL is a Python-based Gradient Boosting Trees (GBT) library, similar to popular packages such as [XGBoost](https://xgboost.readthedocs.io/en/stable/), [CatBoost](https://catboost.ai/), but specifically designed and optimized for reinforcement learning (RL). GBRL is implemented in C++/CUDA aimed to seamlessly integrate within popular RL libraries. 

## Overview

GBRL adapts the power of Gradient Boosting Trees to the unique challenges of RL environments, including non-stationarity and the absence of predefined targets. The following diagram illustrates how GBRL uses gradient boosting trees in RL:

GBRL features a shared tree-based structure for policy and value functions, significantly reducing memory and computational overhead, enabling it to tackle complex, high-dimensional RL problems.
