---
repo: "alchemy-color/athanor"
name: "athanor"
description: "Measured spectral upsampler for spektrafilm film emulation (Paulo Cunha Martins - Alchemy Color)"
readmeQualityOk: true
url: "https://github.com/alchemy-color/athanor"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-29T20:30:57Z"
lastCommitAt: "2026-12-01T11:57:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["alchemy-color"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0a993cd9f9d4889bc566cc78d7b4e98d86cf31c47abd9abddc4c71e86d15c58/alchemy-color/athanor"
---

# Athanor 2026: a reflectance upsampling table for spectral film simulation

Paulo Cunha Martins - Alchemy Color. 2026 beta 2.1.

*An athanor is the alchemist's furnace, built to hold a steady, even heat over long periods for slow transformations. The name refers to the gradual, controlled conversion of measured spectra into a reflectance table.*

A camera or a grading pipeline gives a colour as three numbers, but film responds to the colour's full spectrum. Turning
the three numbers back into a spectrum has no unique answer: infinitely many spectra share one RGB value (metamers). An
upsampler therefore infers the most plausible spectrum, and that choice decides how the simulated film is exposed.
