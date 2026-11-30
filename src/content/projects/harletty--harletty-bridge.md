---
repo: "harletty/harletty-bridge"
name: "harletty-bridge"
description: "Dolby TrueHD / E-AC-3 (Atmos) / DTS:X / Auro3D / Eclipsa decoder bridge plugin for the Omniphony renderer"
readmeQualityOk: true
url: "https://github.com/harletty/harletty-bridge"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["atmos", "eac3", "truehd", "bridge", "decoder", "renderer", "spatial-audio", "omniphony", "eclipsa", "eclipsa-audio"]
stars: 52
forks: 10
openIssues: 3
closedIssues: 5
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2026-05-02T18:25:09Z"
lastCommitAt: "2026-11-30T15:16:14Z"
lastReleaseAt: "2026-07-29T12:29:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 36
maintainers: ["harletty", "pcrlnd"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc8edfb3d25c1cc4fefbde5f8545effcc3475323fc77597768cf0926d6de8338/harletty/harletty-bridge"
---

# harletty-bridge

**The Dolby TrueHD / E-AC-3 (Atmos) / DTS:X / Eclipsa decoder for the
[Omniphony](https://github.com/mgth/Omniphony) renderer.**

In plain terms: this is the piece that lets Omniphony (and
[mpv-omniphony](https://github.com/mgth/mpv-omniphony)) actually *play*
a TrueHD or Atmos soundtrack with real 3D object positioning, instead
of the flat stereo/5.1 downmix you normally get. It turns the encoded
audio in your movie file into sound + the spatial information the
renderer needs to place each object in space.

It comes as **plugins**, one per codec family: you don't run them on
their own. You install Omniphony or mpv-omniphony, drop the three files
next to it (or tell the config where they are), and that's the whole
job.
