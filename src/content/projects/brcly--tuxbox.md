---
repo: "brcly/TuxBox"
name: "TuxBox"
description: "Open-source Xbox Series X|S runtime and RDNA 2 shader translator for running unpacked console titles on Linux (via Proton) and Windows."
readmeQualityOk: true
url: "https://github.com/brcly/TuxBox"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [60, 25]
stars: 413
forks: 60
openIssues: 17
closedIssues: 39
watchers: 8
contributors: 38
recentReleases: 0
createdAt: "2026-11-21T12:07:28Z"
lastCommitAt: "2026-11-30T19:33:04Z"
status: "newborn"
tags: []
healthScore: 93
undervaluedScore: 23
maintainers: ["brcly", "NickStallman", "csj0oe"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d0f205505220669bd8789f0cda81c8bbb295fa0cf54efb3d48c93c9fe162371/brcly/TuxBox"
discussionCount: 6
---

TuxBox is an experimental compatibility layer that aims to run Xbox Series X|S games on Linux and Windows PCs. It is Linux-first: Windows has a native Direct3D 12 backend, and game support there is still in development.

## `01 / how it works`

An Xbox Series game mostly calls the same APIs a Windows game does. Windows handles those itself, and Valve's Proton provides them on Linux. TuxBox supplies the part that is specific to the console:

- **Graphics:** the Xbox version of Direct3D 12, plus ray tracing and texture layouts.
- **Shaders:** a translator that turns the console's GPU code into shaders a PC graphics card can run.
- **Other libraries:** the memory, input, storage and audio calls a game actually uses.

We measure progress by what works in real games, not by how many functions exist. [Architecture](https://github.com/brcly/TuxBox/blob/HEAD/docs/ARCHITECTURE.md) · [Library coverage](https://github.com/brcly/TuxBox/blob/HEAD/docs/LIBRARIES.md)

## `02 / status`

TuxBox is early. No retail game is playable yet.
