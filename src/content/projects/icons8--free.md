---
repo: "icons8/free"
name: "free"
description: ".free format is an open efficient format for UI Design vector graphics"
readmeQualityOk: true
url: "https://github.com/icons8/free"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 40
forks: 4
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2023-05-17T18:50:10Z"
lastCommitAt: "2026-12-20T14:57:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 45
maintainers: ["mikolaitisMfs", "mklts", "Hunter3301"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb09eba268a9d320600111ff63c5ed00c6c3dee8ab02811f05c2d912e9de788d/icons8/free"
---

# Free Format

FREE is an open source format for vector graphic files designed to be compact, human-readable, back-compatible, and optimized for multithreaded parsing.

A FREE file is a ZIP archive with the following structure:

- `pages` — folder with JSON files containing layer structure and properties.
- `images` — folder with raster assets. PNG, JPG, BMP, WEBP, GIF, TIFF, and ICO are supported.
- `fonts` — folder with fonts embedded into the document, if any.
- `shared` — folder with JSON files containing structure and properties of components and styles used from shared libraries.
- `document.json` — file with document info data.
- `meta.json` — file with app version, file format, last saved by, when, and other info.
- `preview.webp` — a preview of the file.

Lunacy has the support for the Sketch format from the very beginning. Including both opening and saving such files. It's actually a great format with lots of advantages (JSON, everything bundled in a ZIP archive, extensions via UserInfo, a time-proved data structure, and many others) but over time, we've accumulated a long list of drawbacks that have been limiting Lunacy’s growth.
