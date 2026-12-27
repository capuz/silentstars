---
repo: "beta6/PassGAN"
name: "PassGAN"
description: "Generative Adversarial Network Password Generator . Updated & improved & working version"
readmeQualityOk: true
url: "https://github.com/beta6/PassGAN"
homepage: "https://www.tuxrincon.com/en/mblog/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 36
forks: 10
openIssues: 5
closedIssues: 3
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2023-04-21T17:00:42Z"
lastCommitAt: "2026-12-27T15:37:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 32
maintainers: ["beta6"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c74d584ec1fea8f85c856377139a4190079a74eaad5b9b123e2e1134b9da5ab/beta6/PassGAN"
---

# PassGAN

Implementation of [_PassGAN: A Deep Learning Approach for Password Guessing_](https://arxiv.org/abs/1709.00440), built on the WGAN-GP architecture from [_Improved Training of Wasserstein GANs_](https://arxiv.org/abs/1704.00028) and [improved_wgan_training](https://github.com/igul222/improved_wgan_training).

This repository includes three pretrained models:

- `pretrained`: Original RockYou model (10-character sequences, checkpoint `195000.ckpt`)
- `commonu11`: `darkc0de + openwall + xato-net-10M` filtered/unique model (11-character sequences, checkpoint `checkpoint_195000.ckpt`)
- `csho10`: `crackstation-only-human` model (10-character sequences, checkpoint `checkpoint_150000.ckpt`)
