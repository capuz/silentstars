---
repo: "d-sanoj/sine-portfolio"
name: "sine-portfolio"
description: "A portfolio homepage drawn entirely from sine waves. Personal Blog."
readmeQualityOk: true
url: "https://github.com/d-sanoj/sine-portfolio"
homepage: "https://sanoj.dev"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [54, 39]
topics: ["animation", "blog", "blogging", "fourier", "math", "portfolio", "portfolio-template", "portfolio-website", "sine-wave"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-04T16:16:49Z"
lastCommitAt: "2026-12-29T17:08:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 42
maintainers: ["d-sanoj"]
openGraphImageUrl: "https://opengraph.githubassets.com/710d5d1a41adc705bda3eaa862ea2500f468982610a017e0f1e5b3ebf718b891/d-sanoj/sine-portfolio"
---

# sine.portfolio

  You write an ordinary HTML page. The build turns it into sums of sine waves, and the browser animates them on a canvas.

My portfolio website — https://sanoj.dev/

The whole site is drawn entirely from sine waves. Every letter is one sine curve, and the home page has no text or images in the usual sense: it is built from an ordinary HTML page, so you only ever edit that page.

## How it works

Each stroke on the page is a closed curve written as a Fourier series: a list of `[frequency, amplitude, phase]` terms that are added together to trace it (`src/core/sine/series.js`). Nothing else about the shape is stored.
