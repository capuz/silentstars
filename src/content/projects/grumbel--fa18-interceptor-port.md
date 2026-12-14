---
repo: "Grumbel/fa18-interceptor-port"
name: "fa18-interceptor-port"
description: "F/A-18 Interceptor – Amiga port to C++/SDL2"
readmeQualityOk: true
url: "https://github.com/Grumbel/fa18-interceptor-port"
homepage: "https://fa18-interceptor-port.github.io/"
language: "C++"
languages: ["C++"]
languagePcts: [80]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-16T11:48:18Z"
lastCommitAt: "2026-12-14T09:42:18Z"
status: "thriving"
tags: []
healthScore: 68
undervaluedScore: 44
maintainers: ["Grumbel", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3ef1cae7e2c24d5c9594f3b3fa1ad34c8d919a7da0c597f0ae5da09d95013b8/Grumbel/fa18-interceptor-port"
---

# F/A-18 Interceptor – Modern Port

Port of the 1988 Amiga flight simulator **F/A-18 Interceptor**
(Bob Dinnerman / Intellisoft, Electronic Arts) to C++ and SDL2.

The game's original 68000 code is statically recompiled to C++ at build time
and runs on top of a small runtime that provides what the code expects from
an Amiga 500: the handful of AmigaOS calls it makes (exec, dos, graphics,
intuition and the keyboard/timer/gameport/audio devices) and the custom
chips it programs directly (copper/bitplane display, blitter line and fill
drawing, Paula sound). A 68000 interpreter is kept as fallback and as a
reference; both produce bit-identical frames and audio.

The complete game works: title, enlistment, demo flight, free flight,
training, qualification, missions and the flight log (saved to disk).

## OpenGL renderer status

The standalone [fa18-view](https://github.com/Grumbel/fa18-interceptor-port/blob/HEAD/docs/renderer_audit.md#standalone-terrain-playback)
renders recorded player poses with sky, shoreline and optional static
scenery exported by `--scenery-dump`. Playback draws buildings, runways,
hills and three bridges without the game or its drawing code.
