---
repo: "dllu/nectar"
name: "nectar"
description: "Tools to capture images with Alkeria Necta line scan camera"
readmeQualityOk: true
url: "https://github.com/dllu/nectar"
language: "C++"
languages: ["C++"]
languagePcts: [75]
stars: 67
forks: 2
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2017-09-25T04:39:13Z"
lastCommitAt: "2026-12-26T23:46:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 36
maintainers: ["dllu"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb72efe36d9e52d6ca0c561fc987d44e74612b0998f76e587407f5fe6902a1f3/dllu/nectar"
---

Nectar
====

Some simple programs for capturing images from Alkeria Necta line scan camera.

## Prerequisites

1. Alkeria Necta USB3 camera with proprietary binary drivers version 1.11. If you are using Arch Linux, you can install them using the PKGBUILD in the `arch-linux` directory. If on Ubuntu, just install using the deb file that you download from the Alkeria Download Area.
2. [imgui](https://github.com/ocornut/imgui) 1.91.9 and above
3. SDL2

## Previewing slow subjects

Run `python/postprocess.py` as usual. The preview probes the displacement between
the two green planes at powers-of-two column strides and uses the selected
scale for motion detection, speed correlation, and skew estimation. If there
are too few supported measurements, it doubles the stride and tries again.
The fitted step and reconstruction aperture are expressed in original Bayer
columns. A slow subject therefore contributes multiple original exposures to
each full-resolution output pixel.
