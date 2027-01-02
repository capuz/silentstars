---
repo: "pfdp0/mulan"
name: "mulan"
description: "PyTorch code for Self-Supervised Learning with a Multi-Task Latent Space Objective (MULAN)"
readmeQualityOk: true
url: "https://github.com/pfdp0/mulan"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-04T15:20:05Z"
lastCommitAt: "2027-01-02T10:43:12Z"
lastReleaseAt: "2026-06-19T11:58:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 26
maintainers: ["pfdp0"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f3e1c909fd2a78e34159743f3567e32dc0206df73bb16d3d699ed7fc766c6b2/pfdp0/mulan"
---

# Self-Supervised Learning with a Multi-Task Latent Space Objective (MULAN)

Official PyTorch implementation of the paper  
**"Self-Supervised Learning with a Multi-Task Latent Space Objective"**.

📄 Paper: https://arxiv.org/abs/2602.05845

---

# Pretrained Models

Linear evaluation results on **ImageNet-1k**.

| Method             | Backbone  | Epochs | Lin. Acc. (%) | Backbone weights                                                                                        |
|--------------------|-----------|--------|---------------|---------------------------------------------------------------------------------------------------------|
| SimSiam multi-task | ResNet-50 | 200    | 74.7          | [Link](https://github.com/pfdp0/mulan/releases/download/v2.0/simsiam_multitask_resnet50_200ep_ckpt.pth) |
| MoCo v3 multi-task | ResNet-50 | 200    | 75.7          | [Link](https://github.com/pfdp0/mulan/releases/download/v2.0/mocov3_multitask_resnet50_200ep_ckpt.pth)  |
| BYOL multi-task    | ResNet-50 | 200    | 75.6          | [Link](https://github.com/pfdp0/mulan/releases/download/v2.0/byol_multitask_resnet50_200ep_ckpt.pth)    |
