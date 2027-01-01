---
repo: "hacimertgokhan/merui"
name: "merui"
description: "Desktop UI kit for Blood, Rust, C, C++ and C#. Build macOS, Windows and Linux apps with 21 components, light and dark themes, and a shared C API."
readmeQualityOk: true
url: "https://github.com/hacimertgokhan/merui"
homepage: "https://hacimertgokhan.github.io/merui/"
language: "Vue"
languages: ["Vue"]
languagePcts: [82]
topics: ["appkit", "blood", "blood-lang", "c", "cpp", "cross-platform", "csharp", "desktop", "desktop-app", "ffi"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-21T17:53:26Z"
lastCommitAt: "2027-01-01T11:42:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 43
maintainers: ["hacimertgokhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/93a9ebc18b2b461f9bd28fff3b294ec632877acc13ac9ce72d8a3e17a7cb1f10/hacimertgokhan/merui"
---

MerUI is a desktop UI kit for small utilities, settings windows and interactive tools. It uses AppKit on macOS and Qt 6 Widgets on Windows and Linux. All five language bindings share a C interface for creating controls, reading values and responding to user actions.

The screenshots show the macOS controls in light and dark mode. Try the [workspace preferences example](https://github.com/hacimertgokhan/merui/blob/HEAD/desktop/examples/preferences/main.blood) to switch themes, review the selected settings and restore defaults.

## Quick start

Clone the repository and enter the desktop project.

```sh
git clone https://github.com/hacimertgokhan/merui.git
cd merui/desktop
```

### macOS

On Apple Silicon with macOS 15+, Xcode Command Line Tools and [Blood 0.0.30](https://github.com/anomalyco/blood/releases/tag/v0.0.30), build the preferences and checklist examples.

```sh
make blood
./build/preferences
```

### Linux

With CMake 3.21+, a C++17 compiler and Qt 6 Widgets installed, build and run the C++ example. On Ubuntu, install the prerequisites with `sudo apt install build-essential cmake qt6-base-dev`.
