---
repo: "magicsunday/webtrees-pedigree-chart"
name: "webtrees-pedigree-chart"
description: "SVG pedigree chart module for the webtrees genealogy application — interactive D3.js tree visualization with multiple layouts and up to 25 generations."
readmeQualityOk: true
url: "https://github.com/magicsunday/webtrees-pedigree-chart"
homepage: "https://magicsunday.github.io/"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [60, 23]
topics: ["webtrees", "module", "chart", "svg", "pedigree-chart", "ancestors", "d3", "data-visualization", "visualization", "d3js"]
stars: 59
forks: 17
openIssues: 1
closedIssues: 236
watchers: 4
contributors: 12
recentReleases: 0
createdAt: "2018-11-15T08:14:54Z"
lastCommitAt: "2026-12-25T10:58:00Z"
lastReleaseAt: "2021-12-11T20:14:01Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 57
maintainers: ["magicsunday", "renovate[bot]", "TheDutchJewel"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f0d2ae4a2515a6621cd9badad3aadbf655f5190db5f9bedc17e42331e32d9f0/magicsunday/webtrees-pedigree-chart"
fundingLinks: ["CUSTOM:https://paypal.me/magicsunday"]
---

* [Pedigree chart](#pedigree-chart)
  * [Installation](#installation)
    * [Manual installation](#manual-installation)
    * [Using Composer](#using-composer)
      * [Latest version](#latest-version)
    * [Using Git](#using-git)
  * [Update](#update)
  * [Configuration](#configuration)
  * [Usage](#usage)
  * [Troubleshooting](#troubleshooting)
  * [Development](#development)
    * [Run tests](#run-tests)

# Pedigree chart
This module provides an SVG pedigree chart for the [webtrees](https://www.webtrees.net) genealogy application.
It is capable of displaying up to 25 generations of ancestors from an individual.

**But beware, if you select too many generations, it may take a while and even slow down your system significantly.**

*Fig. 1: A five-generations pedigree chart (drawn top to bottom)*

*Fig. 2: A five-generations pedigree chart (drawn left to right)*

## Installation
Requires webtrees 2.2.7 or a later 2.2 release.
