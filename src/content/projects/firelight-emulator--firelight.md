---
repo: "firelight-emulator/firelight"
name: "firelight"
description: "A libretro-based emulation frontend that aims to be the easiest way to play your retro games, discover awesome mods for those games, and just have a dang good time."
readmeQualityOk: true
url: "https://github.com/firelight-emulator/firelight"
homepage: "https://discord.gg/vMmNPBabkD"
language: "C++"
languages: ["C++"]
languagePcts: [68]
stars: 79
forks: 7
openIssues: 9
closedIssues: 73
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-11-15T14:33:53Z"
lastCommitAt: "2026-12-13T19:17:59Z"
lastReleaseAt: "2025-02-23T18:41:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 44
maintainers: ["biscuitcakes"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c26a888ce63141765cbbe23db4497cd9266c6178811373a5ee09811159a0345/firelight-emulator/firelight"
---

# Firelight Emulator

Firelight is a libretro-based emulation frontend that aims to be the easiest way to play your retro games, discover
awesome mods for those games, and just have a dang good time.

Plus, it's all in one, so you don't need to do anything but download the app, tell it where to find your games, and
start playing! Firelight takes care of the rest.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing
purposes.

### Prerequisites

Here are the things you need to build the application:

- A C++17 compiler. I use Clang, but other stuff should work too... I think.
- CMake 3.24.0 or later.
- The following libraries:
    - Qt6 (6.11)
        - Components:
            - Quick
            - Gui
            - OpenGL
            - QuickControls2
            - Quick3D
            - Sql
            - QuickTest 
            - Multimedia 
            - Network 
            - Widgets 
            - Svg 
            - ShaderTools
    - SDL2
    - spdlog
    - GTest (currently required even without running tests, but this will be fixed later)
