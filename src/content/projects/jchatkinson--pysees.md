---
repo: "jchatkinson/pysees"
name: "pysees"
description: "A GUI Pre and Post Processor for OpenSeesPy"
readmeQualityOk: true
url: "https://github.com/jchatkinson/pysees"
homepage: "https://pysees.app"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [72, 24]
topics: ["finite-element-analysis", "structural-analysis", "structural-engineering", "earthquake-engineering", "opensees"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-02-27T07:22:31Z"
lastCommitAt: "2026-12-22T20:24:56Z"
lastReleaseAt: "2026-12-21T21:24:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 75
maintainers: ["jchatkinson"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd7407d196f515fb5b6ad25d2818addd8594c72ab42bacff11eb6f16c0f134ae/jchatkinson/pysees"
---

# PySees

> **⚠️ Under active development.** PySees is incomplete and evolving rapidly. Features, APIs, and file formats are subject to change without notice, and things may break. Not yet recommended for production or critical work.

## Project Description

PySees is a web-based GUI for building, running, and postprocessing structural models. Models are built parametrically in the browser and analyzed **in the browser** by [Carapace](https://github.com/jchatkinson/pysees/blob/HEAD/../carapace), a Rust finite-element engine compiled to WebAssembly. Results are stored locally (IndexedDB) and visualized in the 3D viewport and plots.

OpenSees is optional. Users who want to run their model in OpenSees can export it as an OpenSeesPy script and run it on their own machine. PySees does not run OpenSees, and has no server-side or local-agent compute.
