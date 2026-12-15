---
repo: "Producdevity/gekko-recomp"
name: "gekko-recomp"
description: "Static recompiler and runtime for GameCube and Wii games on Linux AArch64 handhelds"
readmeQualityOk: true
url: "https://github.com/Producdevity/gekko-recomp"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["aarch64", "arm64", "gamecube", "recompilation", "recompiler", "starlet"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-12T13:13:27Z"
lastCommitAt: "2026-12-15T10:04:22Z"
lastReleaseAt: "2026-12-08T17:41:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 59
maintainers: ["Producdevity"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c8387069c7cb8d6da179ae084187fe01e3244a42bf7a1fd8f3b535db8aeb2a9/Producdevity/gekko-recomp"
---

# gekko-recomp

Static recompiler and runtime for GameCube and Wii games on Linux AArch64 handhelds. Shipped
ports contain no code from the game: at first launch the frontend translates the
executable on the player's own disc straight to AArch64 (the gcbe backend) and caches the
result; a C path (DOL -> C -> clang at build time) is the reference for differential
testing. Both run over a model of the console's memory and hardware. Graphics go through
[Starlet](https://github.com/Producdevity/starlet), which decodes the GX command stream the game writes.

## Layout

```
recompiler/   gekko-recomp: DOL -> C (decoder, emitter, image and config loading);
              gcbe: DOL -> AArch64 code image (a64_backend, a64_translate)
backend/      loader that maps gcbe images into the process; translation of REL modules
runtime/      gcrt: guest memory, CPU state, OS context bridge, devices, disc images
frontend/     SDL2 + OpenGL ES 3.1 frontend shared by the ports
cmake/        AArch64 cross toolchain file
tests/        instruction tests, disc reader check
tools/        headless runner, batch triage (triage.py), disc helpers (rvz2iso.py, gcdisc.py, dis.sh)
```
