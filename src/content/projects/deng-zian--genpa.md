---
repo: "deng-zian/GenPA"
name: "GenPA"
description: "GenPA: Image Generators as Efficient Robot Policies"
readmeQualityOk: true
url: "https://github.com/deng-zian/GenPA"
homepage: "https://deng-zian.github.io/GenPA-website/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["image-generation", "imitation-learning", "libero", "robot-learning", "robot-manipulation", "robotwin"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-22T14:40:46Z"
lastCommitAt: "2026-12-18T05:45:18Z"
lastReleaseAt: "2026-11-23T06:47:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 20
maintainers: ["deng-zian"]
openGraphImageUrl: "https://opengraph.githubassets.com/de58fb5bc835dd6b799b9dc01c69edf368de4f5f39f5a72b7bd87f32424c2a61/deng-zian/GenPA"
---

# GenPA: Image Generators as Efficient Robot Policies

**ICLR 2027**

Zian Deng, Tianyi Zhang, Zilong Zheng, Ziyu Liu, Tao Zhang, Yao Lyu, Shengbo Eben Li

GenPA turns the pretrained FLUX.2 [klein] base 4B image generator into a robot policy. Given RGB images, a language instruction and the robot state, it predicts a 16-step action sequence in one forward pass. We compare depth, segmentation and future prediction as training targets while keeping the policy architecture fixed.

*Both branches update the shared FLUX.2 backbone during training, and only the action branch (left) runs at inference.* [Policy architecture](https://github.com/deng-zian/GenPA/blob/HEAD/docs/ARCHITECTURE.md)

## Results

| Benchmark | Task success with the released depth policy |
| --- | --- |
| LIBERO | **99.10%** on the checkpoint-selection states. |
| LIBERO-Plus | **83.79%** with Clean instructions and **83.01%** with Official instructions. |
| RoboTwin 2.0 | **92.08%** on Clean and **90.82%** on Randomized, averaging **91.45%**. |
