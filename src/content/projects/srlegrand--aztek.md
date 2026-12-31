---
repo: "srlegrand/Aztek"
name: "Aztek"
description: "Modelling, UVs, rigging and animation that behaves like familiar 3D software. Rust core, Qt shell, Vulkan viewport, Python."
readmeQualityOk: true
url: "https://github.com/srlegrand/Aztek"
language: "Rust"
languages: ["Rust", "C++"]
languagePcts: [68, 20]
topics: ["3d", "animation", "dcc", "modeling", "qt", "rigging", "rust", "vulkan"]
stars: 67
forks: 16
openIssues: 13
closedIssues: 1275
watchers: 3
contributors: 7
recentReleases: 10
createdAt: "2026-11-05T11:08:23Z"
lastCommitAt: "2026-12-30T11:09:30Z"
lastReleaseAt: "2026-12-30T01:12:36Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["calmasacow", "DonnieAlex", "srlegrand"]
openGraphImageUrl: "https://opengraph.githubassets.com/92074de2534b628a94ddea891baa017688773e625d6c944dacbedb79df64317d/srlegrand/Aztek"
discussionCount: 17
---

## Build Linux

    git clone https://github.com/srlegrand/Aztek.git
    cd Aztek
    ./build.sh --deps --run

## Build Windows

    git clone https://github.com/srlegrand/Aztek.git
    cd Aztek
    .\build.bat -Run

From PowerShell, with Visual Studio 2022.

## Build Mac

    git clone https://github.com/srlegrand/Aztek.git
    cd Aztek
    ./build-macos.sh --run

On a new Mac, `git clone` asks to install Xcode's command line tools first: install them, then run it again. The
script installs whatever else is missing (Homebrew, which asks for your password, CMake, Ninja, MoltenVK and Rust).

What you build yourself runs straight away: Windows checks programs that were downloaded. Prebuilt packages are under
[Install](#install), and [Running unsigned builds](#running-unsigned-builds) says how to open the Windows one.
