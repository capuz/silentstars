---
repo: "jkkronk/jsense_mri_reconstruction"
name: "jsense_mri_reconstruction"
description: "Numpy and pytorch implementation of JSENSE reconstruction"
readmeQualityOk: true
url: "https://github.com/jkkronk/jsense_mri_reconstruction"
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
createdAt: "2021-01-27T01:38:07Z"
lastCommitAt: "2026-12-26T20:43:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 39
maintainers: ["jkkronk"]
openGraphImageUrl: "https://opengraph.githubassets.com/85034b3f8d6353f3a7f61c9b69c37a7e4b03d6d797b4f912c1b417b18940e762/jkkronk/jsense_mri_reconstruction"
---

# JSENSE MRI Reconstruction

A clean, fast **NumPy** and **PyTorch** implementation of **JSENSE** (*Joint Image Reconstruction and Sensitivity Estimation in SENSE*) for accelerated multi-coil parallel MRI reconstruction ([Ying & Sheng, *Magn. Reson. Med.*, 2007](https://onlinelibrary.wiley.com/doi/full/10.1002/mrm.21245)).

Instead of holding pre-calibrated coil sensitivity maps fixed throughout reconstruction, JSENSE parameterizes the smooth coil sensitivities with 2D orthonormal polynomial basis functions and **jointly optimizes** both the complex MR image and the coil sensitivity maps via alternating minimization.

---
