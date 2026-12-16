---
repo: "tmlr-group/RewardFlow"
name: "RewardFlow"
description: "[NeurIPS 2026] RewardFlow: Can Action-Level Reward Be Estimated from State-Graph Topology in Agentic RL?"
readmeQualityOk: true
url: "https://github.com/tmlr-group/RewardFlow"
homepage: "https://arxiv.org/abs/2603.18859"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [65, 20]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-12T06:34:06Z"
lastCommitAt: "2026-12-16T02:07:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 41
maintainers: ["ShawFeng99", "AndrewZhou924"]
openGraphImageUrl: "https://opengraph.githubassets.com/09483c1f673de5efc0aac8c8993af73ea7c5fd67784cd50f0ed9fe3685be6e90/tmlr-group/RewardFlow"
---

Xiao Feng · Bo Han · Zhanke Zhou · Jiaqi Fan · Jiangchao Yao · Ka Ho Li · Dahai Yu · Michael Kwok-Po Ng

  &nbsp;
  &nbsp;
  &nbsp;
  &nbsp;
  &nbsp;

**RewardFlow** estimates action-level rewards from the topology of a state graph
built from sampled trajectories. Shared states connect observed transitions
across trajectories, allowing an action to benefit from paths to success found
in other trajectories. The resulting action-level advantages complement
trajectory-level advantages during policy optimization, without a learned
process reward model or manual action-level annotations.

# News

- **[2026] RewardFlow accepted at NeurIPS 2026!** See the [paper](https://arxiv.org/abs/2603.18859).

# Quick Feature Summary

| Component | RewardFlow |
| --- | --- |
| Reward estimation | Shared state graphs connect sampled trajectories for the same task |
| Propagation | Backward reward propagation from observed successful states |
| Policy optimization | Action-level advantages complement trajectory-level advantages |
| Benchmarks | ALFWorld, WebShop, Sokoban and search tasks |
| Example configuration | Qwen2.5-3B-Instruct on ALFWorld, 150 updates |
