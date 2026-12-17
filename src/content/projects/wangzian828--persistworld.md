---
repo: "wangzian828/PersistWorld"
name: "PersistWorld"
description: "Write, Evolve, Read: Streaming Cameras into a Persistent World State for 4D Occupancy Forecasting"
readmeQualityOk: true
url: "https://github.com/wangzian828/PersistWorld"
homepage: "https://wangzian828.github.io/PersistWorld"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["4d-occupancy", "autonomous-driving", "nuscenes", "occupancy-forecasting", "pytorch", "world-model", "occ3d"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-11-23T10:42:24Z"
lastCommitAt: "2026-12-17T11:30:49Z"
lastReleaseAt: "2026-11-23T10:43:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 21
maintainers: ["wangzian828"]
openGraphImageUrl: "https://opengraph.githubassets.com/40586318b56de8aee0472e30adfbbf57af24a964ab2b045c09cd83b5a66a5dc9/wangzian828/PersistWorld"
---

# PersistWorld

**Write, Evolve, Read: Streaming Cameras into a Persistent World State for 4D Occupancy Forecasting**

ZiAn Wang<sup>1</sup>, Tianyi Wang<sup>2</sup>, Zhihao Chen<sup>1</sup>, Manni Cui<sup>3</sup>, Junkai Chen<sup>4</sup>,
ZhiJin Chen<sup>4</sup>, Ruiqi Liu<sup>4</sup>, Junfei Wu<sup>4</sup>, Huanyu Zhang<sup>4</sup>, Shu Wu<sup>4,†</sup>

Technology, <sup>4</sup>Institute of Automation, Chinese Academy of Sciences. <sup>†</sup>Corresponding author.

[Project page](https://wangzian828.github.io/PersistWorld) · [Weights](https://huggingface.co/ZiAnwang/PersistWorld) · [Paper](https://arxiv.org/abs/2611.30573)

PersistWorld streams camera frames into a 3D world state anchored in the scene. When a capture group of
surround-view images arrives, the **Evolver** carries the state to its capture time, the **Writer** writes the
evidence of the new images into it, and the **Reader** decodes the current occupancy. To forecast, the Evolver
advances a copy of the state to any queried time along the ego trajectory and the Reader decodes it in the queried
ego frame. One model serves every horizon from 1 to 8 s.
