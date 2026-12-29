---
repo: "deadbeef7/ElectroBench"
name: "ElectroBench"
description: "A OpenGL 3.3 benchmark designed specifically to benchmark old and new PCs."
readmeQualityOk: true
url: "https://github.com/deadbeef7/ElectroBench"
language: "C++"
languages: ["C++", "C"]
languagePcts: [57, 25]
topics: ["benchmark", "benchmarks", "c", "cpp", "glmark2", "glsl", "glsl-shader", "glsl-shaders", "make", "makefile"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 7
createdAt: "2024-04-25T15:49:07Z"
lastCommitAt: "2026-12-29T11:26:14Z"
lastReleaseAt: "2026-12-25T10:54:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 90
maintainers: ["deadbeef7", "mbarkimbarek12-debug"]
openGraphImageUrl: "https://opengraph.githubassets.com/84b089dce6db39f1e6d7f6261db6c788ba55555c02d307b95fe3a92ebf400628/deadbeef7/ElectroBench"
---

# ElectroBench

**PS : For the Android, PSVITA and PSP versions check here : [ports repo](https://github.com/deadbeef7/ElectroBench-ports)** or the **[ports branch](https://github.com/deadbeef7/ElectroBench/tree/ports)**

ElectroBench is a 60+45+45+45 second long four-scene benchmark specifically designed to run on old and modern PCs.
All four scenes use OpenGL 3.3 core, GLSL 3.30, and C++, and make for compilation. It is designed to be a replacement for glmark (even though it is great and I used it before) and maybe 3DMark.

It ships **one** executable that contains **all four** scenes:

All four scenes present at **1280x720 fullscreen**. Pass `--windowed` to run in a window instead;
fullscreen is suppressed automatically whenever `--screenshot` or `--width` is given, so the
headless capture pipeline can still pin the framebuffer exactly.
