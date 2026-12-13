---
repo: "kornia/kornia-slam"
name: "kornia-slam"
description: "Real-time visual-inertial SLAM in Rust, built on kornia-rs."
readmeQualityOk: true
url: "https://github.com/kornia/kornia-slam"
homepage: "https://www.kornia.org/slam/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["computer-vision", "jetson", "oak-d", "rerun", "robotics", "rust", "slam", "vio", "visual-inertial-odometry", "visual-slam"]
stars: 120
forks: 36
openIssues: 95
closedIssues: 33
watchers: 9
contributors: 13
recentReleases: 1
createdAt: "2025-01-20T22:47:57Z"
lastCommitAt: "2026-12-13T18:09:57Z"
lastReleaseAt: "2026-09-27T17:28:33Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 82
undervaluedScore: 44
maintainers: ["edgarriba", "cjpurackal", "Aatman09"]
openGraphImageUrl: "https://opengraph.githubassets.com/c56c182a3b3c4ae87a678efff29a8d49235d37c223a8d8cfe9e1657ea09b0867/kornia/kornia-slam"
fundingLinks: ["GITHUB:https://github.com/kornia"]
---

# kornia-slam

Real-time visual-inertial SLAM in Rust, built on [kornia-rs](https://github.com/kornia/kornia-rs).

> **v0.1 — early release.** The API will change between minor versions.

keypoints, and a follow view.</sub>

## Features

- Two pipelines: `Vio`, a sliding-window stereo-inertial odometry (the goal pipeline), and `OrbSlam`, a monocular, stereo or visual-inertial ORB SLAM with a persistent map
- Local bundle adjustment, including visual-inertial BA
- Place recognition (DBoW2) and loop closure with pose-graph optimization
- Offline refiner subcommands: `session-build`, `offline-ba` (global visual-inertial BA) and `densify`
- Sources: EuRoC, LaMAria, TUM-VI, Hilti, MCAP, OAK-D, UVC webcams
- Terminal UI, Rerun streaming, TUM trajectory output scored by `scripts/eval/evaluate.py`
