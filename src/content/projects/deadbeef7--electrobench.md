---
repo: "deadbeef7/ElectroBench"
name: "ElectroBench"
description: "A OpenGL 2.1/3.3 benchmark designed specifically to benchmark old and new PCs."
readmeQualityOk: true
url: "https://github.com/deadbeef7/ElectroBench"
language: "C++"
languages: ["C++", "C"]
languagePcts: [49, 37]
topics: ["benchmark", "benchmarks", "c", "cpp", "glmark2", "glsl", "glsl-shader", "glsl-shaders", "make", "makefile"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 6
createdAt: "2024-04-25T15:49:07Z"
lastCommitAt: "2026-11-28T12:12:50Z"
lastReleaseAt: "2026-11-24T11:16:22Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 88
maintainers: ["deadbeef7", "hegjon"]
openGraphImageUrl: "https://opengraph.githubassets.com/60fa4ea9bc38615be86589eb6551b38d6ce928f40b0bb0bd4d0aae3f36623725/deadbeef7/ElectroBench"
---

# ElectroBench

**PS : For the Android, PSVITA and PSP versions check here : [ports repo](https://github.com/deadbeef7/ElectroBench-ports)** or the **[ports branch](https://github.com/deadbeef7/ElectroBench/tree/ports)**

ElectroBench is a 60+45+45 second long three-scene benchmark specifically designed to run on old and modern PCs.
All three scenes use OpenGL 3.3 core, GLSL 3.30, and C++, and make for compilation. It is designed to be a replacement for glmark (even though it is great and I used it before) and maybe 3DMark.

It ships **one** executable that contains **all three** scenes:

All three scenes present at **1280x720 fullscreen**. Pass `--windowed` to run in a window instead;
fullscreen is suppressed automatically whenever `--screenshot` or `--width` is given, so the
headless capture pipeline can still pin the framebuffer exactly.
