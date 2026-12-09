---
repo: "facebookresearch/loopmap"
name: "loopmap"
description: "LoopMap: Structure-from-Motion by Looping a Feedforward Transformer"
readmeQualityOk: true
url: "https://github.com/facebookresearch/loopmap"
homepage: "https://facebookresearch.github.io/loopmap/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 463
forks: 17
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-04T14:37:25Z"
lastCommitAt: "2026-12-09T17:11:23Z"
status: "newborn"
tags: []
healthScore: 86
undervaluedScore: 7
maintainers: ["ahojnnes", "lpanaf"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffd79650040ee64e3e733dfce2b5d46ed13030552af92c7aa11bc812ea098404/facebookresearch/loopmap"
---

estimate, first globally (like motion averaging), then locally (like bundle adjustment). Pose AUC@5° rises from 4.1 at

---

## Overview

Feedforward reconstruction models predict cameras and geometry in a single pass, so they cannot refine their
estimate, and their accuracy drops on harder view graphs. **LoopMap** loops a pretrained feedforward model,
[VGGT-Ω](https://github.com/facebookresearch/vggt-omega), adding depth at test time by reusing its weights: every
iteration fuses the previous iteration's latent tokens with the image encodings, which are re-injected as an anchor,
and lets the model correct its own estimate.

- **Loops a feedforward transformer.** Encode the images once, then repeat *fuse → aggregate* with the same
  weights; decode cameras and depth whenever you need them.
- **Adaptive stopping.** The loop stops once the latent tokens settle, so easy inputs take a few iterations and hard ones take more.
- **Accurate.** LoopMap outperforms all feedforward and optimization-based baselines in camera and geometry
  accuracy across 23 datasets on average, with margins that grow on hard view graphs and long sequences.

---
