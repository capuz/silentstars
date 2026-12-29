---
repo: "OwlMightyCh/film-scan-calibration"
name: "film-scan-calibration"
description: "Colour transforms for camera-scanned film, derived from manufacturer datasheets instead of eyeballed curves"
readmeQualityOk: true
url: "https://github.com/OwlMightyCh/film-scan-calibration"
language: "Swift"
languages: ["Swift", "C++", "Python"]
languagePcts: [47, 27, 25]
stars: 22
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-08-11T13:01:56Z"
lastCommitAt: "2026-12-29T11:29:51Z"
lastReleaseAt: "2026-12-29T10:32:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 13
maintainers: ["OwlMightyCh"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d4be20095875bfccc0aa9efd416206caeaf90540f965d5da414af85b91b450f/OwlMightyCh/film-scan-calibration"
---

# Film Scan Calibration

Colour transforms for camera-scanned film, derived from manufacturer
datasheets. No curve is adjusted by eye.

[Sample results](#sample-results) · [What this does](#what-this-does) · [Watch the films](#watch-the-films) · [How it works](#how-it-works) · [What is provided](#what-is-provided) · [Using the tables](#using-the-tables) · [Scanning a roll](#scanning-a-roll) · [Regenerating the tables](#regenerating-the-tables) · [Building for another apparatus](#building-for-another-apparatus) · [Limitations](#limitations) · [Documentation](#documentation) · [Related projects](#related-projects) · [Licence](#licence) · [Credits](#credits)

## What this does

The colour of a camera scan depends on the light source, the sensor and, on
colour negative film, the orange mask. The usual remedy is a set of
per-channel curves, adjusted until a known grey renders grey. This project
models the optical behaviour of the film from published spectral data and
lands the result on a defined colorimetric standard. A script generates every
transform from datasheet measurements, and no stage inspects the photograph.
