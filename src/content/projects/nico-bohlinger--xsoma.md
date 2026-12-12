---
repo: "nico-bohlinger/xsoma"
name: "xsoma"
description: "Humanoid velocity tracking on rough terrain in under a minute. Holosoma's Unitree G1 task learned with a world model in JAX, 12.3x faster than FastSAC on four H100s."
readmeQualityOk: true
url: "https://github.com/nico-bohlinger/xsoma"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 51
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-08T00:54:40Z"
lastCommitAt: "2026-12-12T18:43:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 10
maintainers: ["nico-bohlinger"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd23c25bb1d3ba2aa9d87147fbfa773be7153e03b3e8b9dbe7fef08ce12df8b4/nico-bohlinger/xsoma"
---

# XSoma

**Humanoid velocity tracking on rough terrain in 1.24 seconds.** XSoma v2 trains the Unitree G1 task of
[Holosoma](https://github.com/amazon-far/holosoma) to Holosoma's FastSAC bar in **1.24 s** on 4 H100s (**2.66 s** on 1 H100;
**2.86 s** on the strict README clock) — **33× faster than matched XSoma v1** (`40.79 s` on the same fine grid) and
**457× faster than Holosoma FastSAC** (`9.44 min`), while finishing 15-minute runs with lower velocity error (`0.28–0.29 m/s`)
and fewer falls (`0.1–0.4%`).

Paper (v1): [XMimic and XSoma: Learning Humanoid Motion Tracking and Locomotion in Under a Minute](https://arxiv.org/pdf/2611.20452)
(Nico Bohlinger, Jan Peters, 2026), alongside [XMimic](https://github.com/nico-bohlinger/xmimic). For the original v1
release, see tag `v1` or run `python train.py` without `--form`.

## Results

Every checkpoint is evaluated identically in the pinned MuJoCo Warp evaluator (`2048` robots, 20 s deterministic episodes,
terrain scale 0.5). Target: Holosoma's FastSAC bar (`rew_tracking_lin_vel ≥ 0.95`, `rew_tracking_ang_vel ≥ 0.8`), held
for 3 consecutive checkpoints with zero subsequent dips.
