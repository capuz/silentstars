---
repo: "MechaFauna-ai/Falcata"
name: "Falcata"
description: "CUDA accelerated gradient boosted decision trees and random forests for NVIDIA GPUs. Fastest-growing tree."
readmeQualityOk: true
url: "https://github.com/MechaFauna-ai/Falcata"
homepage: "https://docs.mechafauna.ai/Falcata/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [50, 29]
topics: ["automl", "cuda", "gbdt", "gpu", "gradient-boosting", "kaggle", "lightgbm", "machine-learning", "python", "random-forest"]
stars: 45
forks: 4
openIssues: 49
closedIssues: 67
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-05-03T15:39:30Z"
lastCommitAt: "2026-12-27T10:38:20Z"
lastReleaseAt: "2026-12-19T19:27:20Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 47
maintainers: ["maxwbuckley", "BelixRogner"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9554703adac2baad7d43c3f60e71fa1d65a3a0ed0c4c2c8b09c00373b670efc/MechaFauna-ai/Falcata"
discussionCount: 0
---

Falcata
=======

CUDA-native gradient boosted decision trees, random forests, diverse-tree
AutoML ensembles, and lossless forest compression for NVIDIA GPUs.

*Falcataria moluccana* — the falcata — is one of the fastest-growing trees on
earth. This one grows them faster too.

Falcata is a CUDA-native library for gradient boosted decision trees, random
forests (`boosting="rf"`), and pure-tree / hybrid tabular AutoML
(`DiverseEnsemble`): a leaf-wise learner whose training loop was rebuilt around
batched, level-parallel GPU kernels rather than one split at a time.
