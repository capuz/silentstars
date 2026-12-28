---
repo: "isboonto/jumpercraft"
name: "jumpercraft"
description: "Free, offline breadboard designer and Arduino / electronics simulator for teaching: oscilloscope, AC power and three-phase circuits. Runs in the browser or on Windows."
readmeQualityOk: true
url: "https://github.com/isboonto/jumpercraft"
homepage: "https://isboonto.github.io/jumpercraft/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [85]
topics: ["arduino", "breadboard", "circuit-simulator", "education", "electronics", "fritzing-alternative", "rust", "simulator", "tauri"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-23T10:47:26Z"
lastCommitAt: "2026-12-28T07:55:07Z"
lastReleaseAt: "2026-12-01T05:15:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 69
undervaluedScore: 61
maintainers: ["isboonto"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0fe36931e50dd6d19e6108a062cc8fa3f523f5d0d27b7956679745b31b2b1fc/isboonto/jumpercraft"
fundingLinks: ["GITHUB:https://github.com/isboonto"]
---

# JumperCraft 1.8

*Formerly called Wirebench (renamed in 1.0.0-beta.2, because that name was already in use).*

A free, offline breadboard designer and electronics simulator. Inspired by the breadboard view in tools like Fritzing, with built-in simulation for the **Arduino UNO Q** and similar boards, and bench instruments (multimeter, oscilloscope, data plotter, Bode plotter, logic analyzer, function generator, power supply) for analog circuits with or without a microcontroller.

## Run it

**In a browser, nothing to install:** open **https://isboonto.github.io/jumpercraft/app/** (the website, **https://isboonto.github.io/jumpercraft/**, has an *Open in your browser* button). The site is rebuilt by `.github/workflows/pages.yml` on every push to `main` that changes it: the landing page from the `site` folder, the app from the `web` folder. Run `node serve.js --site` to preview the same layout at http://localhost:8081.
