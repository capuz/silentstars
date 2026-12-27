---
repo: "FrameOS/cases"
name: "cases"
description: "Parametric cases for e-ink displays"
readmeQualityOk: true
url: "https://github.com/FrameOS/cases"
homepage: "https://cases.frameos.net"
language: "OpenSCAD"
languages: ["OpenSCAD"]
languagePcts: [93]
topics: ["eink", "epaper", "openscad", "parametric-modelling", "waveshare"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-01-19T01:16:38Z"
lastCommitAt: "2026-12-27T16:43:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 60
undervaluedScore: 53
maintainers: ["mariusandra", "dccourt"]
openGraphImageUrl: "https://opengraph.githubassets.com/bac3ad4a606b6b9290f847ff5f250491ac0bd73b6dc117d26734961bdc2bd792/FrameOS/cases"
---

# FrameOS parametric cases

https://cases.frameos.net/

## Case 1

- Parametric design - change any dimension and regenerate
- Two part design where the lid screws to the body with heat set inserts
- Designed for vertical printing without supports
- Print in place kickstand
- USB cutout hole in the back
- Hole for hanging the frame on the wall
- Custom number of screws on any edge
- Custom cutouts on any side

### Waveshare 7.3" E Spectra 6 color

Features a kickstand. The case depth for electronics is 12mm.

### Waveshare 13.3" E Spectra 6 color

The case depth for electronics is 10mm.

## Developing locally

Install [Flox](https://flox.dev/), clone the repo, and activate the project environment:

```sh
flox activate
```

Open any of the `.scad` files directly from that shell, or run the build:

```sh
npm run build
```

## Visual regression snapshots

Render all `.scad` files from `cases/` at the tracked camera angles. The Flox environment uses OpenSCAD unstable/nightly, and the visual regression renderer uses full OpenSCAD rendering instead of preview rendering. By default this writes `4000x3000` PNGs for `iso-front`, `iso-back`, `top`, and `bottom`:
