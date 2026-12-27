---
repo: "Skeegan123/bloodspatial"
name: "bloodspatial"
description: "Local 3D reconstruction and Gaussian splatting in Blood, with native dual-fisheye support, visual SLAM and a macOS viewer."
readmeQualityOk: true
url: "https://github.com/Skeegan123/bloodspatial"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["3d-reconstruction", "blood", "fisheye", "gaussian-splatting", "photogrammetry", "slam", "structure-from-motion"]
stars: 23
forks: 2
openIssues: 7
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-25T18:42:49Z"
lastCommitAt: "2026-12-27T18:25:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 26
maintainers: ["Skeegan123"]
openGraphImageUrl: "https://opengraph.githubassets.com/88ca760d6332c1f00c4a8ab9e156e4611ffb8b73fd4866fc5ad0887e187905af/Skeegan123/bloodspatial"
---

# BloodSpatial [](https://github.com/Skeegan123/bloodspatial/actions/workflows/checks.yml)

Reconstruct a 3D scene from photos or an unstitched 360° video. Inspect camera paths, repair gaps and train Gaussian splats locally. The [Blood](https://github.com/anomalyco/blood) reconstruction CLI is about 7 MiB on Apple silicon.

| Reconstruction on an Apple M4 Pro | Wall time | Result |
| --- | ---: | --- |
| [5 photos from EPFL Fountain](#reproduce-the-five-photo-run) · CPU | **0.324 s** | 5/5 cameras · 13,425 points |
| [22-minute Insta360 X5 walk](https://github.com/Skeegan123/bloodspatial/blob/HEAD/docs/slam-handoff.md) · Metal | **11m 30s** | 2,811/2,811 selected positions · 767,321 points |

The photo time is the median of five runs. The walk is an earlier single run from video to saved project, with no repair pass. Both timings exclude splat training. [See accuracy, memory and settings →](https://github.com/Skeegan123/bloodspatial/blob/HEAD/BENCHMARKS.md)

## Build

On Windows x86-64, follow the [PowerShell setup and five-photo example](https://github.com/Skeegan123/bloodspatial/blob/HEAD/docs/workflows.md#windows-x86-64).
