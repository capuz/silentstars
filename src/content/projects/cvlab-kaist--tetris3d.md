---
repo: "cvlab-kaist/Tetris3D"
name: "Tetris3D"
description: "Official implementation of \"Tetris3D: 3D Scene Generation with Objects That Fit Together\""
readmeQualityOk: true
url: "https://github.com/cvlab-kaist/Tetris3D"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 49
forks: 1
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-10-06T11:18:38Z"
lastCommitAt: "2026-12-28T07:59:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 67
undervaluedScore: 18
maintainers: ["kjae0", "cvlab-kaist"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6454173b5653a0527b72e0a7c90b62db0d77e527ede3832613a8b09a9b71020/cvlab-kaist/Tetris3D"
---

> **TL;DR** &nbsp; *From one image to a 3D scene whose objects fit together.*

## ✨ Overview

**[Tetris3D](https://arxiv.org/abs/2610.10539)** reconstructs a complete 3D scene from a single image by generating objects in physical dependency order. Each object uses its neighbors' geometry and physical relationships as context, so its shape and pose account for the scene around it—even where contact and occlusion hide parts of the object.

- **Objects that fit:** model interactions such as support, containment, and leaning during generation.
- **Complete, separate meshes:** recover individual objects together with their placement in a shared scene.

## 📌 TODO

- [x] Release the paper and project page.
- [ ] Release inference code and a runnable single-image example.
- [ ] Release training and evaluation code with configurations.
- [x] Release the [ComOb dataset construction code](https://github.com/cvlab-kaist/Tetris3D/blob/HEAD/ComOb/).
- [ ] Release the ComOb dataset and scene compositions.
- [ ] Release pretrained model checkpoints.
