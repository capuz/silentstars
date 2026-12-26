---
repo: "yeshenpy/Nevo-CRL"
name: "Nevo-CRL"
description: "(ICML 2026 Spotlight) Code for paper: Neuro-evolutionary Continual Reinforcement Learning"
readmeQualityOk: true
url: "https://github.com/yeshenpy/Nevo-CRL"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-29T07:31:03Z"
lastCommitAt: "2026-12-26T12:02:52Z"
status: "thriving"
tags: []
healthScore: 45
undervaluedScore: 17
maintainers: ["yeshenpy"]
openGraphImageUrl: "https://opengraph.githubassets.com/b941ad53ef03e14b8d6b8452c6a23ccac145141baa2fe2b778a09bbd7a380b7e/yeshenpy/Nevo-CRL"
---

# 🧬 Nevo-CRL: Neuro-evolutionary Continual Reinforcement Learning

**(ICML 2026 Spotlight)** The official implementation of **Neuro-evolutionary Continual Reinforcement Learning**. [[Paper]](https://openreview.net/forum?id=Hv0jK8xYcT)

Nevo-CRL is a continual reinforcement learning method inspired by the way biological brains reuse and protect neural circuits. It maintains a fixed-capacity monolithic policy network and learns a task-specific sparse connectivity pattern for every task through neuro-evolutionary optimization.

Specifically, Nevo-CRL contributes as follows:

- :brain: Maintains one fixed-capacity policy network for a continually growing task stream.
- :dna: Builds a population of task-specific masks and evolves the policy connectivity for each new task.
- :lock: Stores the best mask and freezes its activated neurons to prevent catastrophic forgetting.
- :repeat: Reuses neurons from previously acquired skills according to task-semantic similarity.
- :recycle: Uses importance-guided crossover and pruning to optimize connectivity and recycle low-activity neurons.
