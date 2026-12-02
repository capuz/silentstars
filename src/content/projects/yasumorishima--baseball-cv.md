---
repo: "yasumorishima/baseball-cv"
name: "baseball-cv"
description: "Baseball biomechanics from Driveline OpenBiomechanics motion capture (C3D): skeletons, kinematic sequence, body efficiency"
readmeQualityOk: true
url: "https://github.com/yasumorishima/baseball-cv"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["baseball", "biomechanics", "computer-vision", "motion-capture"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-02-24T23:32:52Z"
lastCommitAt: "2026-12-01T23:52:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 55
maintainers: ["yasumorishima", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/270b6efda7ae0ad9f94ec9bc332c35309f33708d9c4dc4bae56019de4608ab15/yasumorishima/baseball-cv"
---

# baseball-cv: Baseball Skeleton Analysis with Computer Vision

Biomechanical skeleton analysis pipeline for baseball pitching and hitting motions. Combines motion capture data (C3D) with computer vision (MediaPipe) to extract joint angles, angular velocities, and correlate body mechanics with performance metrics.

## Pipeline Overview

| Section | Script | Description |
|---------|--------|-------------|
| **Getting Started** | `skeleton_c3d.py` | Load Driveline OBP C3D files with [ezc3d](https://github.com/pyomeca/ezc3d) → 3D skeleton visualization & animation |
| | `skeleton_video.py` | MediaPipe Pose detection on video → skeleton overlay & keypoint CSV |
| | `skeleton_analysis.py` | Joint angle & angular velocity extraction from C3D data |
