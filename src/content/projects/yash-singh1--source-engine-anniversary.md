---
repo: "Yash-Singh1/source-engine-anniversary"
name: "source-engine-anniversary"
description: "Source Engine leak modified for HL2 Anniversary running on macOS"
readmeQualityOk: true
url: "https://github.com/Yash-Singh1/source-engine-anniversary"
language: "C++"
languages: ["C++"]
languagePcts: [75]
stars: 35
forks: 1
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 29
recentReleases: 0
createdAt: "2026-11-21T10:32:24Z"
lastCommitAt: "2026-12-26T09:45:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 39
maintainers: ["Yash-Singh1"]
openGraphImageUrl: "https://opengraph.githubassets.com/52c4eebe494406451df7bb65b0695f4236fcc955e0cbdaddfa0f8ec10f90013c/Yash-Singh1/source-engine-anniversary"
---

# Source Engine - HL2 Anniversary Edition

This branch is a decomp of HL2 Anniversary Edition built off the TF2 2018 Source Engine leak and `nillerusr`'s build system ported to MacOS. If you're looking for the decomp of Half-Life 2's 20th Anniversary Update Source Engine, see the [`bytematch`](https://github.com/Yash-Singh1/source-engine-anniversary/tree/bytematch) branch.

## Building & Installing

Clone the repository with its submodules and run every command below from inside it:

```sh
git clone --recursive https://github.com/Yash-Singh1/source-engine-anniversary.git
cd source-engine-anniversary
```

If you already cloned without `--recursive`, run `git submodule update --init --recursive` inside the repository.

Install the dependencies with [Homebrew](https://brew.sh):

```sh
brew install pkg-config python3 sdl2 freetype fontconfig jpeg-turbo libpng
```

or with [MacPorts](https://www.macports.org) (make sure `/opt/local/bin` is on your `PATH` when running `waf configure`):

```sh
sudo port install pkgconfig libsdl2 freetype fontconfig libjpeg-turbo libpng
```

Then build and install:
