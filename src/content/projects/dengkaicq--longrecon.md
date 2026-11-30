---
repo: "DengKaiCQ/LongRecon"
name: "LongRecon"
description: "Official Python Tools of LongRecon Benchmark"
readmeQualityOk: true
url: "https://github.com/DengKaiCQ/LongRecon"
homepage: "https://huggingface.co/datasets/DengKaiCQ/LongRecon"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["3d", "benchmark", "depth-estimation", "large-scale", "sfm", "slam"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-08T12:03:42Z"
lastCommitAt: "2026-11-30T15:20:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 38
maintainers: ["DengKaiCQ"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b1d5b154bb96c966d6e4fc838073c64db77f73d5316bb7d5fac007ae523b888/DengKaiCQ/LongRecon"
---

A large-scale benchmark for continuous, long-sequence 3D reconstruction. Each sequence uses Unreal Engine to render synchronized RGB and depth along a camera trajectory, and get the ground-truth camera intrinsics and poses directly from the engine.

## Abstract

LongRecon is a benchmark for continuous, long-sequence 3D reconstruction rendered in Unreal Engine 5.8. It uses Lumen's ray-traced lighting and reflections to produce high-fidelity RGB images close to the photo in real life, while the engine provides synchronized, dense metric depth and ground-truth 6-DoF camera poses in a shared world coordinate system. In total, LongRecon contains 336,361 frames across 8 sequences, with a total camera trajectory length of 64.952 km and a total duration of 186 minutes. Common evaluation benchmark of Oxford Spires, KITTI Odometry, and VBR have average trajectory lengths of approximately 0.32 km, 2.02 km, and 2.31 km, respectively. These benchmarks often use handheld or vehicle-mounted rigs, which tend to keep motion near ground level. Forward-facing cameras also tend to look along the direction of travel.
