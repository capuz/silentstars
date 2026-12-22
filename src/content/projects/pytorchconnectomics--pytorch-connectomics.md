---
repo: "PytorchConnectomics/pytorch_connectomics"
name: "pytorch_connectomics"
description: "PyTorch Connectomics: segmentation toolbox for EM connectomics"
readmeQualityOk: true
url: "https://github.com/PytorchConnectomics/pytorch_connectomics"
homepage: "https://pytorchconnectomics.github.io/pytorch_connectomics/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["computer-vision", "neuroscience", "connectomics", "pytorch", "segmentation", "biomedical-image-processing", "microscopy", "deep-learning"]
stars: 202
forks: 91
openIssues: 0
closedIssues: 45
watchers: 3
contributors: 41
recentReleases: 0
createdAt: "2019-03-27T16:13:33Z"
lastCommitAt: "2026-12-22T20:19:55Z"
lastReleaseAt: "2025-09-28T03:27:53Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 47
maintainers: ["donglaiw", "isWangjunjie", "iammanoj807"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d7908660e4a8e647cd5fdebf51cae8dea66863d0c6116b875ac4a36df0d25a1/PytorchConnectomics/pytorch_connectomics"
---

**Modern deep learning for 2D / 3D connectomics.** Train, run inference, decode, and evaluate segmentation pipelines on large EM volumes — from a single GPU to multi-node clusters.

For deployment, see the [training, ONNX inference and CPU ABISS workers](https://github.com/PytorchConnectomics/pytorch_connectomics/blob/HEAD/deploy/README.md).
MedNeXt-S is built in and uses only PyTorch. The demo uses a compact MedNeXt and native PyTorch augmentation.
For ZYX labels, `pipeline_profile: abiss` produces three destination-stored affinity channels in X−1, Y−1, Z−1 order. See the [standalone recipe](https://github.com/PytorchConnectomics/pytorch_connectomics/blob/HEAD/deploy/train/affinity.yaml).

---
