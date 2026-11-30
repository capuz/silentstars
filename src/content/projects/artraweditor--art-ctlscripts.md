---
repo: "artraweditor/ART-ctlscripts"
name: "ART-ctlscripts"
description: "A collection of CTL scripts for the ART raw processor"
readmeQualityOk: true
url: "https://github.com/artraweditor/ART-ctlscripts"
language: "Visual Basic 6.0"
languages: ["Visual Basic 6.0"]
languagePcts: [100]
stars: 6
forks: 3
openIssues: 2
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2024-11-29T10:37:28Z"
lastCommitAt: "2026-11-30T12:35:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 49
maintainers: ["agriggio", "spoilerhead"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c05ef2c6cfdce19cde327c15bca98bdaf992a972044167b63c077aae4685bc8/artraweditor/ART-ctlscripts"
---

# README

This repository contains a list of [custom CTL scritps](https://artraweditor.github.io/Luts) plugins for the [ART](https://artraweditor.github.io) raw processor.

## Installation in ART

Each script can be loaded as a LUT in ART. In order to make it available automatically, it can simply be copied to the `ctlscripts` directory in the ART config folder (e.g. on Linux that would be `$HOME/.config/ART/ctlscripts`).
Note that many of the scripts depend also on the `_artlib.ctl` auxiliary library, so make sure to copy also that when installing.

## License

[GNU GPLv3](https://www.gnu.org/licenses/gpl-3.0.html)

## Available scripts

- `bwmix.ctl`: black & white conversion with a user-defined mix of the red,
  green and blue channels

- `chmix.ctl`: channel mixer (each output channel is a linear combination of
  the input R, G and B channels)

- `colorbalancergb.ctl`: color balance RGB, adapted from the darktable module of
  the same name (hue shift, vibrance, contrast, and chroma / saturation /
  brilliance grading for shadows, midtones and highlights)

- `colormix.ctl`: mixes a user-selected RGB color with the image, using
  various blending modes
