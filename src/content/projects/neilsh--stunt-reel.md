---
repo: "neilsh/stunt-reel"
name: "stunt-reel"
description: "In-progress research notes and a native Rust + wgpu engine for Stunt Island (1992): .ALL/.FLM/.SOD parsing, glTF export, and frame-by-frame parity with the original player"
readmeQualityOk: true
url: "https://github.com/neilsh/stunt-reel"
homepage: "https://neilsh.github.io/stunt-reel/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [52, 44]
stars: 7
forks: 1
openIssues: 100
closedIssues: 1118
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-28T23:37:14Z"
lastCommitAt: "2026-12-17T21:59:36Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 98
undervaluedScore: 58
maintainers: ["neilsh"]
openGraphImageUrl: "https://opengraph.githubassets.com/96986caeafd53c3b379f88724be258d6041cd57dd64b033025831bc23365e517/neilsh/stunt-reel"
discussionCount: 0
---

# stunt-reel

> **Note**
>
> **Independent fan project.** Not affiliated with or endorsed by the publisher or rights holders of *Stunt Island*, and not sold by us.
> The game's files are not part of this repository, apart from a few small, credited exceptions, and our licences cover only our own work in it: see [`NOTICE.md`](https://github.com/neilsh/stunt-reel/blob/HEAD/NOTICE.md).

Format analysis, documentation, and modern reconstruction for *Stunt Island* (1992, Walt Disney Computer Software / The Assembly Line): offline-tested Rust and Python parsers for its file formats, a native `wgpu` renderer (`stuntreel`) that plays the standalone film reels, and a dosbox-automation harness that captures frames from the original `PLAYONE.EXE` to check the renderer against.
