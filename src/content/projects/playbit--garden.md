---
repo: "playbit/garden"
name: "garden"
description: "Garden software substrate"
readmeQualityOk: true
url: "https://github.com/playbit/garden"
homepage: "https://playbit.garden/"
language: "C"
languages: ["C", "Haskell"]
languagePcts: [49, 34]
stars: 17
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-30T22:02:19Z"
lastCommitAt: "2026-12-12T18:45:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 48
maintainers: ["rsms"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8370a536e75a30527d095a5aa1eef855dc4629f8a826274792ac3a6a8d6d467/playbit/garden"
---

# Garden

Garden is a substrate for software: a clean-slate operating system for
aarch64 on which people make everything from an "OS" of their own to
full-screen games and little apps, mostly by asking an AI, and pass what
they made to each other by a hash.

## The idea

- **You can replace the desktop.** Home and the compositor are programs written in
  Garden’s own language, G. They use the same display and input mechanisms available
  to other programs. An early experiment replaced the compositor with a Mac OS
  9-style desktop. [Historical PR 89](https://playbit.garden/historical/pr89.md)
- **Programs run in cells.** A cell is an isolated, single-threaded aarch64 process.
  The supervisor, `sv`, controls its memory mappings. Capabilities let cells
  exchange messages, share memory and use devices. The supervisor and cell runtime
  are written in freestanding C and assembly.
- **Source is part of a running Garden.** An instance keeps G definitions in a
  versioned source graph. You can browse and edit a function by name. Its source
  hash identifies a particular version and the definitions it depends on, so someone
  else can fetch the same program and build it.
