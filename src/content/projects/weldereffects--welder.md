---
repo: "weldereffects/welder"
name: "welder"
description: "Welder is a node-based compositor for real shot work, built by a working VFX artist. It's free to download and free to use on commercial jobs. The source is open."
readmeQualityOk: true
url: "https://github.com/weldereffects/welder"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 33
forks: 8
openIssues: 24
closedIssues: 49
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-10-22T14:17:51Z"
lastCommitAt: "2026-12-01T21:50:10Z"
lastReleaseAt: "2026-11-19T14:38:16Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 45
maintainers: ["welderfx", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/82b9075c84d7e62372b44419f685c0a83dbed4168b3d52a4300211d9e8d63909/weldereffects/welder"
---

# Welder

An open-source, node-based compositor in the classic node-based style: 32-bit float linear,
pull-based tiled rendering, OpenFX plugins, and a translator that imports .nk scripts.

Two programs share one engine:

* **`welder_ui`, the editor.** It has a classic layout: viewer with timeline,
  node graph, properties bin and node toolbar. The classic default hotkeys (the panel
  under the mouse decides what a key does, so B is Blur in the graph and the blue
  channel in the viewer), Project Settings (S over the graph), drag pipes to
  connect, keyframes, undo, and .nk script import. Help > Keyboard Shortcuts
  lists every key.
* **`welder`, the command-line renderer**, for batch and farm work.
