---
repo: "Lornatang/srgan"
name: "srgan"
description: "PyTorch implementation of SRGAN and SRResNet for 2×, 4× and 8× image super-resolution. Includes pretrained models, resumable training, evaluation and inference."
readmeQualityOk: true
url: "https://github.com/Lornatang/srgan"
homepage: "https://arxiv.org/abs/1609.04802"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["pytorch", "gan", "computer-vision", "deep-learning", "image-super-resolution", "image-upscaling", "pretrained-models", "srgan", "srresnet", "super-resolution"]
stars: 484
forks: 115
openIssues: 4
closedIssues: 84
watchers: 4
contributors: 5
recentReleases: 1
createdAt: "2020-04-18T12:43:29Z"
lastCommitAt: "2026-12-29T12:01:34Z"
lastReleaseAt: "2026-12-26T09:39:35Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 81
undervaluedScore: 35
maintainers: ["Lornatang"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dbf3d07ea7c89b726be49847ddc58fab31432fcb4510c7e64531f11936a4e04/Lornatang/srgan"
---

# SRGAN

Train SRResNet, fine-tune SRGAN and upscale RGB images at 2×, 4× or 8× in PyTorch.
The 4× models follow the SRResNet-MSE and SRGAN-VGG54 objectives from [Ledig et al.][paper].
The recipes use RGB images in [0, 1], a smaller ImageNet snapshot and epoch-based training. The 2× and 8× models extend the same approach.

[Pretrained models][release] · [Datasets](#datasets) · [Experiment guide](https://github.com/Lornatang/srgan/blob/HEAD/docs/experiments.md) · [Development](https://github.com/Lornatang/srgan/blob/HEAD/CONTRIBUTING.md) · [Use as a template](https://github.com/Lornatang/srgan/blob/HEAD/CONTRIBUTING.md#start-a-project-from-this-template)

## Quick start

We recommend **Python 3.13**. The project supports Python 3.12 and 3.13 only.
The project pins PyTorch 2.16.0 and TorchVision 0.29.2. See [installation with uv](https://github.com/Lornatang/srgan/blob/HEAD/CONTRIBUTING.md) for locked CPU and CUDA environments.
If you already have a checkout, start at the installation step in the project root.
The installation includes the `srgan` command. You can also use `python -m srgan`.
