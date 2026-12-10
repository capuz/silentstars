---
repo: "Velotic-Field/SvgViewerWidgetTWX"
name: "SvgViewerWidgetTWX"
description: "Thingworx widget for runtime display and manipulation of a SVG"
readmeQualityOk: true
url: "https://github.com/Velotic-Field/SvgViewerWidgetTWX"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["svg", "thingworx-warehouse", "thingworx-widget"]
stars: 16
forks: 8
openIssues: 5
closedIssues: 19
watchers: 10
contributors: 7
recentReleases: 0
createdAt: "2019-01-15T09:59:17Z"
lastCommitAt: "2026-12-10T18:46:08Z"
lastReleaseAt: "2023-09-05T19:21:33Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 37
maintainers: ["abalousek"]
openGraphImageUrl: "https://opengraph.githubassets.com/9eb70c101bd0d0cfc4554ebb1d7d45398e2815429507761045898b5fc9856a40/Velotic-Field/SvgViewerWidgetTWX"
---

# SVG viewer for Thingworx

View dynamic responsive SVG files within Thingworx, in order to show plant layouts, floor maps, process diagrams and a wide variety of other usecases.

# Index

- [About](#about)
- [Usage](#usage)
    + [The SVG file](#1-the-svg-file)
    + [The data infotable](#2-the-data-infotable)
      - [Overrides in a nested infotable](#21-overrides-in-a-nested-infotable)
      - [Overrides in a flat infotable](#overrides-in-a-flat-infotable)
      - [Types of overrides](#22-types-of-overrides)
    + [Bindings and properties](#3-bindings-and-properties)
    + [Installation](#4-installation)
- [Development](#development)
- [Resources](#resources)
  * [SVG Demo starter kit](#2-svg-demo-starter-kit)
    + [Installation](#21-installation)
    + [Usage](#22-usage)
- [Gallery](#gallery)
- [Credit/Acknowledgment](#credit-acknowledgment)
- [License](#license)

# About
This is a Thingworx widget allowing visualization of dynamic [SVG](https://en.wikipedia.org/wiki/Scalable_Vector_Graphics) files. It works by receiving an SVG file and an InfoTable dataset containing "overrides".
