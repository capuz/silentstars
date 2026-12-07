---
repo: "zhenghuizhao/ChangeBridge"
name: "ChangeBridge"
description: "[CVPR2026] ChangeBridge: Spatiotemporal Image Generation with Multimodal Controls for Remote Sensing"
readmeQualityOk: true
url: "https://github.com/zhenghuizhao/ChangeBridge"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 24
forks: 2
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-02-22T11:34:29Z"
lastCommitAt: "2026-12-07T10:34:44Z"
lastReleaseAt: "2026-12-07T10:19:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 16
maintainers: ["zhenghuizhao"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad06f4d36a88cae186ce98a86e36a93c7a5068912e0bd2f5a89bb0792174e1bb/zhenghuizhao/ChangeBridge"
---

# ChangeBridge: Spatiotemporal Image Generation with Multimodal Controls for Remote Sensing

[[ArXiv]](https://arxiv.org/abs/2507.04678) [[CVPR]](https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_ChangeBridge_Spatiotemporal_Image_Generation_with_Multimodal_Controls_for_Remote_Senisng_CVPR_2026_paper.html)

## Abstract

ChangeBridge generates post-event scenes from pre-event observations under multimodal controls.

- It supports conditional forecasting from planned changes.
- It serves as a data engine for change detection tasks.

## A. Preparations

### 1. Datasets

| Modality | Dataset |
|---|---|
| Layout | [WHU-CD](https://gpcv.whu.edu.cn/data/building_dataset.html) |
| Semantic | [SECOND](https://drive.google.com/file/d/1mN8jzCKKK27p3ODGoDgepjiRYGQpB34u/view) |
| Text | [LEVIR-CC](https://huggingface.co/datasets/lcybuaa/LEVIR-CC/resolve/main/Levir-CC-dataset.zip?download=true) · [LevirCC_Coords.zip](https://github.com/zhenghuizhao/ChangeBridge/blob/HEAD/LevirCC_Coords.zip?raw=true) |

Extract `LevirCC_Coords.json` into the LEVIR-CC dataset root.
