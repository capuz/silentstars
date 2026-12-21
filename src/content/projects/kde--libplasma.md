---
repo: "KDE/libplasma"
name: "libplasma"
description: "Plasma library and runtime components"
readmeQualityOk: true
url: "https://github.com/KDE/libplasma"
homepage: "https://invent.kde.org/plasma/libplasma"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [60, 32]
stars: 18
forks: 11
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 326
recentReleases: 0
createdAt: "2023-11-25T12:12:53Z"
lastCommitAt: "2026-12-21T10:35:25Z"
status: "thriving"
tags: ["funded", "fork_magnet"]
healthScore: 79
undervaluedScore: 69
maintainers: ["zzag", "kbroulik", "veggero"]
openGraphImageUrl: "https://opengraph.githubassets.com/af18770e153bd7823d8941357a9f84b90cb549c22588f8fcbf653e36eca63596/KDE/libplasma"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# libplasma

Foundational libraries, components, and tools of the Plasma workspaces

## Introduction
libplasma provides the following:
- QML components that can be used by any Plasma shell
- A C++ library: `libplasma` itself
- Script engines

## QML components
### org.kde.plasma.core

Bindings for libplasma functionality, such FrameSvg, see @ref core.

### org.kde.plasma.components
Graphical components for common items such as buttons, lineedits, tabbars and so on. Compatible subset of the MeeGo components used on the N9, see @ref plasmacomponents.

### org.kde.plasma.extras
Extra graphical components that extend org.kde.plasma.components but are not in the standard api, see @ref plasmaextracomponents.

### org.kde.plasma.plasmoid
Attached properties for manipulating the current applet or containment, see @ref libplasmaquick

## libplasma
This C++ library provides:
- rendering of SVG themes
- loading of files from a certain filesystem structure: packages
- data access through data engines
- loading of the plugin structure of the workspace: containments and applets

See @ref libplasma.
