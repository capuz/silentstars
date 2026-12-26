---
repo: "john-athan/exodus"
name: "exodus"
description: "Open, edit and save Origin (.opj, .opju) projects natively and for free: on the Mac, on Windows and in the browser. Rust, no dependencies."
readmeQualityOk: true
url: "https://github.com/john-athan/exodus"
homepage: "https://exodus.kaleve.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["curve-fitting", "data-analysis", "macos", "macos-app", "opju", "origin", "originpro", "plotting", "rust", "scientific-visualization"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T18:11:16Z"
lastCommitAt: "2026-12-26T20:35:40Z"
lastReleaseAt: "2026-12-20T21:35:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 49
maintainers: ["john-athan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1484973556/c79ab6d5-301c-425d-8e54-f76f0fa73d30"
---

# Exodus

**Open, edit and save Origin projects for free on Mac, Windows and the web.**

[Open in the browser](https://exodus.kaleve.dev) · [Downloads](https://github.com/john-athan/exodus/releases/latest) · [Workspace tour](https://github.com/john-athan/exodus/blob/HEAD/docs/interface.md)

Exodus reads and writes OriginLab's `.opj` and `.opju` project files. It is a native app for
macOS and Windows, and the same app compiled to WebAssembly at
[exodus.kaleve.dev](https://exodus.kaleve.dev), written in Rust with no dependencies beyond the
standard library and the system's own frameworks.

Project data stays on your device. Each save is read back and checked before it is handed to
the filesystem. If an edit cannot be written safely, Exodus explains why. Browsers with permission
can save to the original file. Other browsers download a copy and ask you to check it.

Choose **Try Example** and click a point on Graph15. **Source** shows the worksheet values and
the offset used to draw the curve. **Compare** puts the drawing next to the saved Origin preview.
Choose **Overview** to see the other windows of the folder where Origin left them. The **Grid**
button puts them side by side.
