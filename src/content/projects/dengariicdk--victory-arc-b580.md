---
repo: "dengarIicdk/victory-arc-b580"
name: "victory-arc-b580"
description: "VIctory on Intel Arc: the configuration that held 33 minutes on a B580, as a ready binary plus the patches"
readmeQualityOk: true
url: "https://github.com/dengarIicdk/victory-arc-b580"
language: "Python"
languages: ["Python", "Batchfile"]
languagePcts: [77, 23]
stars: 6
forks: 0
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-29T15:09:44Z"
lastCommitAt: "2026-11-30T19:32:54Z"
lastReleaseAt: "2026-11-30T19:32:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 19
maintainers: ["dengarIicdk"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc2c225e363d20063265b5021f4d11d1e0f84d8cef107395aded96b6469b02f4/dengarIicdk/victory-arc-b580"
---

# VIctory on Intel Arc — a configuration that holds

A ready-to-run build of [VIctory](https://github.com/trustno1-coder/VIctory-NVIDIA) for **Intel Arc**, from the
one configuration we got to run for half an hour without losing the device. No compiling, no patching: download
`victory.exe` from the release, put it beside your own dump with `PLAY.bat`, start it.

## Two profiles in v2

**[Download v2](https://github.com/dengarIicdk/victory-arc-b580/releases/tag/arc-b580-v2)**

| profile | file | what it gives | measured on a B580 |
|---|---|---|---|
| **Fast** | `victory.exe` | the title's own FSR at 960x540 with dropped mips | **24 fps**, 21-minute sessions |
| **Sharp** | `victory-xess.exe` + `xess-libs.zip` | Intel **XeSS** answers the title's upscale calls inside the layer | 16-18.5 fps, sharpest picture measured (luma `spread 72.4`) |

`spread` is the standard deviation of luma in a frame; higher is more detail.

Fast is three steps: `victory.exe` and `PLAY.bat` beside your dump, double-click,
wait out the shader warm-up. Sharp needs `xess-libs.zip` unpacked beside it and
`PLAY-XESS.bat`; in game the upscale only fires in the world, never in menus.
