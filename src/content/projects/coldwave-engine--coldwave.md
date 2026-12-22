---
repo: "Coldwave-Engine/coldwave"
name: "coldwave"
description: "A free game engine for 2D and 3D where every run replays exactly. Source available."
readmeQualityOk: true
url: "https://github.com/Coldwave-Engine/coldwave"
homepage: "https://coldwave.sh"
language: "Rust"
languages: ["Rust", "C++"]
languagePcts: [50, 25]
topics: ["2d", "3d", "ai-agents", "csharp", "deterministic", "game-engine", "gamedev", "luau", "mcp", "replay"]
stars: 38
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-17T16:40:59Z"
lastCommitAt: "2026-12-22T20:21:25Z"
lastReleaseAt: "2026-12-22T04:57:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 19
maintainers: ["joydle-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ca90032c0fb5908b840673f9491d26a912d1a68a923c1adfeb3de1d9cce32a1/Coldwave-Engine/coldwave"
---

A free game engine for 2D and 3D, with gameplay in Luau or C#.<br>
Version 0.5: a download for macOS on Apple silicon, and the source for everywhere else.</p>

## What it is

Coldwave is a game engine for 2D and 3D games. You write a game as text (a project file,
scenes in TOML, scripts in Luau or C#) and one program, `frost`, makes, plays, checks,
tests, profiles and exports it.

- **A run replays.** Sixty fixed steps a second and one checksum a step, the same on the
  desktop and in a browser. A game keeps a recording of a play, and `frost test` replays it
  and requires the same checksums and pictures, so a change shows exactly where the game
  went another way.
- **The engine is a server.** The editor, the command line and a coding agent are equal
  clients of one protocol: step the game, hold its input, read and write its world, swap a
  script while it runs, capture a frame. `frost mcp` serves it to an agent as tools.
- **Small.** Built by the 0.5.2 release, a 2D game with a script (the `pong` template) is
  7.4 MB on the desktop and 1.68 MB for the web with gzip (WebGPU; 2.46 MB with WebGL2).
