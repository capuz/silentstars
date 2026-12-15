---
repo: "captain-mayhem/captainsengine"
name: "captainsengine"
description: "A cross-platform game engine with focus on classical point-and-click adventures"
readmeQualityOk: true
url: "https://github.com/captain-mayhem/captainsengine"
language: "C++"
languages: ["C++"]
languagePcts: [75]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2015-07-21T16:55:07Z"
lastCommitAt: "2026-12-15T23:37:03Z"
lastReleaseAt: "2016-04-05T19:13:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 73
maintainers: ["captain-mayhem"]
openGraphImageUrl: "https://opengraph.githubassets.com/31fde09145b3bdbf6771cb3dfe110d6b0378b73b12174a264857396aed3a83c4/captain-mayhem/captainsengine"
---

# Captain's Game Engine [](https://github.com/captain-mayhem/captainsengine/actions/workflows/build.yml)
A cross-platform game engine with focus on classical point-and-click adventures

## The structure of the repository
On top level is the code of the engine and its main projects. In this Readme, they are sorted by importance:
* **Engine**: The core engine, renderer, system, io, physics, etc. Everything that is not adventure or project specific
* **Adventure**: The adventure engine, based on the core engine.
  * AdvEngine/Engine: The adventure engine written in C++.
  * Designer: the mighty adventure editor, the StoryDesigner (C++ on the engine's ImGui; Windows and Linux)
* editor: A very basic 3D scene editor for the core engine; it also loads and shows glTF and FBX models (`.gltf`, `.glb`, `.fbx`), with a panel for their nodes, animations and materials
* OSMRacer: A car racing game based on OpenStreetMap data
* torchdelve: Torchdelve, a turn-based multiplayer dungeon crawler in 3D (client, server and the level compiler; Windows and Linux).
