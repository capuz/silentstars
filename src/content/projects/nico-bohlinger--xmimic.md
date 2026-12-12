---
repo: "nico-bohlinger/xmimic"
name: "xmimic"
description: "Whole-body motion tracking for the Unitree G1 in under a minute. BlinkMimic's world-model trainer rebuilt in JAX, 3.7x faster on four H100s."
readmeQualityOk: true
url: "https://github.com/nico-bohlinger/xmimic"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 215
forks: 13
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-07T00:46:23Z"
lastCommitAt: "2026-12-12T18:43:27Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 10
maintainers: ["nico-bohlinger"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf9905700170b80dbd89d963a14d7ed5220ebfbd777a8ad76e7ba4368b6766d9/nico-bohlinger/xmimic"
---

# XMimic

**Whole-body motion tracking for the Unitree G1 in 8.4 seconds.** XMimic v2 reaches BlinkMimic's target on all 40 LAFAN1
clips in **8.4 s** on 4 H100s (**26.4 s** on 1 H100) — **6.2× faster than XMimic v1** (`52 s`) and **22.8× faster than
BlinkMimic** (`3.19 min`), evaluated in the exact untouched `v1` MuJoCo Warp evaluator.

Paper (v1): [XMimic and XSoma: Learning Humanoid Motion Tracking and Locomotion in Under a Minute](https://arxiv.org/pdf/2611.20452)
(Nico Bohlinger, Jan Peters, 2026), alongside [XSoma](https://github.com/nico-bohlinger/xsoma). For the original v1
release (exact BlinkMimic algorithm match), see tag `v1` or run `python train.py` without `--form`.

## Results

Every 100th checkpoint is evaluated on all 40 LAFAN1 clips × 4 replicas in the untouched `v1` MuJoCo Warp evaluator.
Target: normalized return ≥ 0.82 with 0/40 failed clips, held for 3 consecutive checkpoints (compilation excluded).
