---
repo: "Clownacy/clownmdsdk"
name: "clownmdsdk"
description: "Toolchain for creating Sega Mega Drive homebrew with modern C++."
readmeQualityOk: true
url: "https://github.com/Clownacy/clownmdsdk"
language: "C++"
languages: ["C++"]
languagePcts: [78]
topics: ["cpp23", "sega-genesis", "sega-mega-drive", "toolchain-script", "embedded"]
stars: 29
forks: 2
openIssues: 1
closedIssues: 7
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2024-08-30T03:47:40Z"
lastCommitAt: "2026-12-03T02:47:18Z"
lastReleaseAt: "2025-08-08T16:47:35Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 96
undervaluedScore: 57
maintainers: ["Clownacy"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad45a8229f85bac35ded8152182faf0162820c1c9b6ee33ce3faef26fd8a6da8/Clownacy/clownmdsdk"
fundingLinks: ["GITHUB:https://github.com/Clownacy"]
---

# ClownMDSDK

ClownMDSDK is a toolchain for developing Sega Mega Drive/Sega Genesis homebrew
in freestanding C++. The toolchain includes GNU Binutils, GCC, and some
essential libraries and scripts. Convenience functions are provided for
performing low-level tasks such as writing to the VDP's registers.

Unlike SGDK, this is explicitly NOT a framework nor game engine: this project's
sole concern is enabling the creation of bare-metal Mega Drive software using
C++; handling controller inputs, playing sounds, and displaying graphics are
all tasks which are left to the user.


## Building

Building requires a Unix-like environment. Linux users should be able to build
the toolchain natively, while Windows users should install and use MSYS2 or
WSL.

The process of building and installing the toolchain is done in four stages,
denoted by the four subdirectories. See each of the subdirectories' README
files for details. After all stages are complete, the toolchain will be
completely installed and ready for use.
