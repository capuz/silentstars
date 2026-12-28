---
repo: "preethamam/AutomaticPanoramicImageStitching-AutoPanoStitch"
name: "AutomaticPanoramicImageStitching-AutoPanoStitch"
description: "AutoPanoStitch is an open-source automatic panoramic image stitching suite (AutoStitch-inspired) in C++, Python, and MATLAB. It supports feature matching, RANSAC/MLESAC, bundle adjustment, gain compensation, multiband blending, and multi-projection warping (planar, cylindrical, spherical, equirectangular, stereographic) with sample data."
readmeQualityOk: true
url: "https://github.com/preethamam/AutomaticPanoramicImageStitching-AutoPanoStitch"
language: "MATLAB"
languages: ["MATLAB", "C++", "Python"]
languagePcts: [44, 27, 27]
topics: ["panorama", "panorama-stitching", "panorama-image", "matlab", "image-processing", "image-stitching", "image-stitcher", "image-stitch"]
stars: 21
forks: 4
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-01-25T05:23:54Z"
lastCommitAt: "2026-12-28T12:12:45Z"
lastReleaseAt: "2024-05-04T21:54:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 57
maintainers: ["preethamam"]
openGraphImageUrl: "https://opengraph.githubassets.com/cce147129e92eac6d1d199d552ea03206ed530b33dbe4adaf2575df2481266a2/preethamam/AutomaticPanoramicImageStitching-AutoPanoStitch"
---

# AutoPanoStitch: An automatic panorama stitching MATLAB package

AutoPanoStitch is an automatic panorama stitching package which is native to MATLAB that detects and matches local features (SIFT, vl_SIFT, HARRIS, FAST, SURF, BRISK, ORB and KAZE), estimates transformations via RANSAC/MLESAC, and refines camera parameters with bundle adjustment. It supports planar, cylindrical, spherical, equirectangular (360x180), stereographic, Mercator, fisheye, Vedutismo (Panini), orthographic and little planet projections, can identify multiple panoramas in a set, and uses gain compensation and multiband blending for seamless composites. The pipeline is parallel-ready and highly configurable to balance speed and accuracy, with a simple entry script (main.m) and sample datasets to help you get started quickly. AutoPanoStitch mainly follows the routine described in the paper [Automatic Panoramic Image Stitching using Invariant Features](https://link.springer.com/article/10.1007/s11263-006-0002-3) by Brown and Lowe, which is also used by [AutoStitch](https://matthewalunbrown.com/autostitch/autostitch.htm) and many other commercial image stitching software.
