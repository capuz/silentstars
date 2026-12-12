---
repo: "iamwavecut/Dexterity"
name: "Dexterity"
description: "Dexter-1 computer-use model running locally in a Chrome extension on WebGPU"
readmeQualityOk: true
url: "https://github.com/iamwavecut/Dexterity"
homepage: "https://iamwavecut.github.io/Dexterity/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [71]
stars: 10
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-11T00:49:31Z"
lastCommitAt: "2026-12-12T18:56:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 25
maintainers: ["iamwavecut"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e046c549a179a02695ccce06c6335ed5dee0e55bdb302ce928ffc0d4e334451/iamwavecut/Dexterity"
---

# Dexterity

Dexterity runs [Dexter-1-0.8B](https://huggingface.co/SteelmanLabs/Dexter-1-0.8B), the computer-use model by Steelman Labs, locally in Chrome. A Manifest V3 extension with its own WebGPU runtime watches the tab and moves the mouse. Frames and weights stay on the machine.

- Site: https://iamwavecut.github.io/Dexterity/
- Report: [research/README.md](https://github.com/iamwavecut/Dexterity/blob/HEAD/research/README.md). It covers the runtime choice, 3-bit trellis compression, the extension and all measurements.

Research prototype. The 0.1.1 ZIP and source build offer **Settings → Model → Inference → Fast (experimental)**. On an M2 Max the extension took 148 ms per step in Fast and 410 ms in Full detail (median). Each mode hit 15 of 16 targets and missed a different one. Full detail remains the default. See the [measurements and limitations](https://github.com/iamwavecut/Dexterity/blob/HEAD/research/inference.md).
