---
repo: "mlaux1/rl-blox"
name: "rl-blox"
description: "Modular JAX-based toolbox for implementing RL algorithms."
readmeQualityOk: true
url: "https://github.com/mlaux1/rl-blox"
homepage: "https://github.com/mlaux1/rl-blox"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["algorithms", "jax", "reinforcement-learning", "flax", "gymnasium"]
stars: 23
forks: 9
openIssues: 32
closedIssues: 75
watchers: 4
contributors: 11
recentReleases: 0
createdAt: "2023-05-15T17:34:19Z"
lastCommitAt: "2026-12-15T17:01:18Z"
lastReleaseAt: "2026-02-10T13:38:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 65
maintainers: ["mlaux1", "AlexanderFabisch"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbd7b01b58485e3f1eb583ed0c8c16683de9fb60f508b17c0fd1d02f8b3d438b/mlaux1/rl-blox"
---

# RL-BLOX

        This project contains modular implementations of various model-free and model-based RL algorithms and consists of deep neural network-based as well as tabular representation of Q-Values, policies, etc. which can be used interchangeably.
        The goal of this project is for the authors to learn by reimplementing various RL algorithms and to eventually provide an algorithmic toolbox for research purposes.

> **Caution**
>
> This library is still experimental and under development. Using it may lead
> to experiencing bugs or changing interfaces. If you encounter any bugs or
> other issues, please let us know via the
> [issue tracker](https://github.com/mlaux1/rl-blox/issues). If you are an
> RL developer and want to collaborate, feel free to contact us.

## Design Principles

The implementation of this project follows the following principles:

1. Algorithms are functions!
2. Algorithms are implemented in single files.
3. Policies and values functions are data containers.
