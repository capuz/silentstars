---
repo: "kathyliu579/CollaSpace"
name: "CollaSpace"
description: "CollaSpace: Consistency-Aware Space Collaboration for Contrastive Semi-Supervised Medical Image Segmentation"
readmeQualityOk: true
url: "https://github.com/kathyliu579/CollaSpace"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-12T09:44:32Z"
lastCommitAt: "2026-12-16T09:12:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 12
maintainers: ["kathyliu579"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d9efb41b114b4232b6cd0b94c4a749a0c3e8ebc51a740d6ab98009fa378be99/kathyliu579/CollaSpace"
---

# CollaSpace

**Accepted at AAAI 2027.** [Read the paper on arXiv](https://arxiv.org/abs/2612.22630) · [BibTeX](#citation).

*CollaSpace: Consistency-Aware Space Collaboration for Contrastive Semi-Supervised Medical Image Segmentation*  
Qianying Liu, Zhuo He, Nanqing Guo, Zhongfei Qing, Wanxuan Ru, Xiaojian Yuan, Yiran Guo, Yu Lu, and Paul Henderson

## Motivation

In semi-supervised medical image segmentation, noisy pseudo-labels are especially problematic early in training with very few annotations. The top panels illustrate two instantaneous selection strategies: FixMatch uses a fixed confidence threshold, while SaEn additionally requires classifier and prototype predictions to agree at the current step. Such selection ignores how predictions evolve during training, favoring easy pixels and discarding potentially informative but uncertain regions, such as anatomical boundaries. CollaSpace instead uses **Consistency Count (CC)** to track cross-space agreement over time.
