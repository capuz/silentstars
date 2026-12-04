---
repo: "neilsh/stunt-reel"
name: "stunt-reel"
description: "In-progress research notes and a native Rust + wgpu engine for Stunt Island (1992): .ALL/.FLM/.SOD parsing, glTF export, and frame-by-frame parity with the original player"
readmeQualityOk: true
url: "https://github.com/neilsh/stunt-reel"
homepage: "https://neilsh.github.io/stunt-reel/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [55, 42]
stars: 5
forks: 0
openIssues: 14
closedIssues: 728
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-28T23:37:14Z"
lastCommitAt: "2026-12-04T19:58:08Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 100
undervaluedScore: 59
maintainers: ["neilsh"]
openGraphImageUrl: "https://opengraph.githubassets.com/64f40e439ba38c0138988ffa712de47615708ca9c6277e71d746c2baa1d01955/neilsh/stunt-reel"
discussionCount: 0
---

# stunt-reel

Format analysis, documentation, and modern reconstruction for *Stunt Island* (1992, Walt Disney Computer Software / The Assembly Line): offline-tested Rust and Python parsers for its file formats, a native `wgpu` renderer (`stuntreel`) that plays the standalone film reels, and a dosbox-automation harness that captures frames from the original `PLAYONE.EXE` to check the renderer against.

> **Warning**
>
> **Work in progress (pre-alpha).**
> This is an active reverse-engineering project, not a finished product or a game you can install and play.
> Formats, APIs, command lines and documentation change without notice, and parts of the rendering are known to differ from the original.
> It is developed in collaboration with AI coding agents; [`AGENTS.md`](https://github.com/neilsh/stunt-reel/blob/HEAD/AGENTS.md) is the contributor guide.

No game assets or executables are distributed.
You need your own lawfully obtained copy of the files you want to analyse or play — see [Legal & assets](#legal--assets).
