---
repo: "Draftmode25/FeedForward-for-LichtFeld-Studio"
name: "FeedForward-for-LichtFeld-Studio"
description: "FeedForward for LichtFeld Studio turns video and photos into COLMAP datasets for Gaussian splatting using LingBot-Map, VGGT-Omega or LoopMap."
readmeQualityOk: true
url: "https://github.com/Draftmode25/FeedForward-for-LichtFeld-Studio"
homepage: "https://draftmode25.github.io/FeedForward-for-LichtFeld-Studio/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 219
forks: 10
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-07T20:23:18Z"
lastCommitAt: "2026-12-26T11:59:45Z"
lastReleaseAt: "2026-12-26T11:59:58Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 89
undervaluedScore: 30
maintainers: ["Draftmode25"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c5406c32b277e4247307a4f79a800003f2941302728bcb0e0e3ce489072a6d7/Draftmode25/FeedForward-for-LichtFeld-Studio"
---

# FeedForward for LichtFeld Studio

**Go from handheld video to a 3D reconstruction in minutes.** FeedForward
estimates where the camera was for each frame, builds a point cloud and
exports a COLMAP-format dataset ready for Gaussian splat training in LichtFeld
Studio. Start with regular video, [stitched 360 footage](https://github.com/Draftmode25/FeedForward-for-LichtFeld-Studio/blob/HEAD/SETUP.md#360-video),
a mix of both, or ordered photos of the same scene.

**New in 3.1.0** · Use [Mixed videos](https://github.com/Draftmode25/FeedForward-for-LichtFeld-Studio/blob/HEAD/SETUP.md#mixed-regular-and-360-videos)
to combine regular and stitched 360 clips in one COLMAP dataset.
[Automatic masking](https://github.com/Draftmode25/FeedForward-for-LichtFeld-Studio/blob/HEAD/SETUP.md#automatic-masking)
can exclude people from the seed cloud, depth maps and splat training.

**VRAM warning** · At the same FPS, Balanced 360 extraction produces eight
times as many images as single-lens video. A GPU that handles a regular
clip can run out of memory much sooner in 360 mode. Start at 1 FPS, check
the projected image count, VRAM and system RAM, then increase coverage.
