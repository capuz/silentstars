---
repo: "darkwere/ServerRecast"
name: "ServerRecast"
description: "UE plugin for navmesh export"
readmeQualityOk: true
url: "https://github.com/darkwere/ServerRecast"
language: "C++"
languages: ["C++", "PowerShell"]
languagePcts: [66, 32]
stars: 91
forks: 53
openIssues: 0
closedIssues: 2
watchers: 11
contributors: 2
recentReleases: 2
createdAt: "2018-03-06T10:13:20Z"
lastCommitAt: "2026-12-22T08:55:32Z"
lastReleaseAt: "2026-12-05T10:56:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 39
maintainers: ["darkwere"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1ee750877652f09cfcbabecfd3769fc3ed15cd80ccd03ee69567a85a9e56cfe/darkwere/ServerRecast"
---

# ServerRecast

Unreal Engine editor plugin for navmesh export.

## Versions

| Unreal Engine | Branch or tag |
| --- | --- |
| 5.9 | `master`, tag `UE5.9` |
| 5.8 | tag `UE5.8` |
| 4.27 | tag `UE4.27` |
| 4.21 | tag `UE4.21` |
| 4.18 | tag `UE4.18` |

This README is for Unreal Engine 5.9. Tested with UE 5.9.0 and Visual Studio 2026 (MSVC 14.50).
For another engine version clone its tag, for example `git clone --branch UE4.27 https://github.com/darkwere/ServerRecast.git`,
and follow the README in it.

The plugin exports the navigation geometry of the open level together with the level's navmesh settings,
and opens RecastDemo from the recastnavigation submodule. RecastDemo builds the navmesh with the same settings
as Unreal Engine and saves it to a file that Detour can load, for example on a game server.
RecastDemo is used as is: recastnavigation needs no changes.

## Installation

You need git and Visual Studio 2026 or 2022 with the Desktop development with C++ workload.
Unreal Engine 5.9 needs version 17.14 or newer of Visual Studio 2022.

1. Clone the plugin into your project's Plugins folder:
