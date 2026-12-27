---
repo: "Loskh/CraftZero"
name: "CraftZero"
description: "Neural-guided MCTS crafting solver for FFXIV 7.x with standalone pure-Rust inference server"
originalDescription: "Neural-guided MCTS crafting solver for FFXIV 7.x with standalone pure-Rust inference server"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Loskh/CraftZero"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [57, 35]
stars: 6
forks: 1
openIssues: 5
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-12-26T11:00:54Z"
lastCommitAt: "2026-12-27T15:35:23Z"
lastReleaseAt: "2026-12-26T21:28:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 53
maintainers: ["Loskh", "zhui-zi"]
openGraphImageUrl: "https://opengraph.githubassets.com/a02628655f0ad55072374a34abadd7800e1efe20761d9522a076f227ec50f6b1/Loskh/CraftZero"
---

# CraftZero

**Simplified Chinese** | [English](https://github.com/Loskh/CraftZero/blob/HEAD/README_EN.md)

CraftZero is a research project for sequential decision-making in FFXIV production. It combines a **calibrated discrete stochastic simulator**, **Raphael deterministic upper and lower bound certificates**, a **multi-recipe conditioned decomposed value residual network (ResNet-MLP)**, and **Gumbel Sequential Halving stochastic tree search (Chance-Node MCTS)**, and is trained with Expert Iteration (ExIt).

> **Note**
>
> Running `uv run craftzero run --config configs/smoke.yaml` in the repository root validates training, ExIt replay, export, and Rust paired evaluation, starting from sampling without any weights. For the full steps, data sources, and the acceptance method under a 512 search budget, see the [Training and Reproduction Guide](https://github.com/Loskh/CraftZero/blob/HEAD/docs/training.md).

---
