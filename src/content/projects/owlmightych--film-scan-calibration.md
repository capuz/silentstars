---
repo: "OwlMightyCh/film-scan-calibration"
name: "film-scan-calibration"
description: "Colour transforms for camera-scanned film, derived from manufacturer datasheets instead of eyeballed curves"
readmeQualityOk: true
url: "https://github.com/OwlMightyCh/film-scan-calibration"
language: "Swift"
languages: ["Swift", "C++", "Python"]
languagePcts: [47, 27, 26]
stars: 23
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-08-11T13:01:56Z"
lastCommitAt: "2027-01-02T10:44:05Z"
lastReleaseAt: "2026-12-29T10:32:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 17
maintainers: ["OwlMightyCh"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebd053b4e20495e4dbb2c7bf04c30d13946eb29886a44df17b4ce750e8de269c/OwlMightyCh/film-scan-calibration"
---

# Film Scan Calibration

Colour tables and nodes for **DaVinci Resolve Studio** that turn camera scans of
film into finished colour. They are computed from the manufacturers' film
datasheets. No curve is adjusted by eye.

[What it needs](#what-it-needs) · [Getting started](#getting-started) · [Sample results](#sample-results) · [Watch the films](#watch-the-films) · [How it works](#how-it-works) · [What is provided](#what-is-provided) · [Building for another apparatus](#building-for-another-apparatus) · [Limitations](#limitations) · [Documentation](#documentation) · [Related projects](#related-projects) · [Licence](#licence) · [Credits](#credits)

## What this does

Photograph film on a light source, and the colours in the file depend on that
light, on the camera and, for colour negative film, on the orange mask. The usual
remedy is a set of curves adjusted until a known grey looks grey. This project
computes the conversion from published film data instead, and every frame of a
roll receives the same one. The light a frame was shot in stays in the picture.
