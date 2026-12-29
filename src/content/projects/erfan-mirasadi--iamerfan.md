---
repo: "erfan-mirasadi/IamErfan"
name: "IamErfan"
description: "3D portfolio"
readmeQualityOk: true
url: "https://github.com/erfan-mirasadi/IamErfan"
homepage: "http://iamerfan.me/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [74, 23]
topics: ["3d", "nextjs", "portfolio", "threejs"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-23T15:59:24Z"
lastCommitAt: "2026-12-29T15:42:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 70
maintainers: ["erfan-mirasadi"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9cad9b06fc50a8dab897a9e45f775514deb877e8d656d8dc8933493079ab64f/erfan-mirasadi/IamErfan"
---

## The idea

The house starts as an architect's drawing: thin lines on matte black. Once it is drawn, a wave of light gives everything its colours: a black Trans Am stands in front of the house, and the camera walks past it and climbs in through the round window.

Everything that tells a story keeps a small hole in reality, where the drawing shows through. Press one and the house turns back into lines, while the thing you pressed stays real.

## How it is made

| Part | What it does |
| :-- | :-- |
| **Light** | Calculated offline with path tracing and stored in small textures, once for daylight and once for the lamps. The page only mixes the two, so real bounced light costs almost nothing per frame. |
| **Drawing** | One post-processing pass finds the edges of the scene from its depth and colours, and decides for every pixel whether it is drawn or real. |
| **Camera** | A path made in Theatre.js, played back by a few lines of code of its own. Every part of it has its own scroll distance, so there is time where there is something to see. |
