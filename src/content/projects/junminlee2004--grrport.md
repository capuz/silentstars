---
repo: "junminlee2004/GRRport"
name: "GRRport"
description: "An unofficial, full-native port for Gravity Rush Remastered on Windows (x86-64) and Linux (x86-64)"
readmeQualityOk: true
url: "https://github.com/junminlee2004/GRRport"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-06T18:01:26Z"
lastCommitAt: "2026-12-27T18:24:27Z"
lastReleaseAt: "2026-12-27T15:04:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 50
maintainers: ["junminlee2004"]
openGraphImageUrl: "https://opengraph.githubassets.com/567a0a2c9cc3da0f23767ffaad50514179af9761288eb93261368e9719f5e2c2/junminlee2004/GRRport"
fundingLinks: ["KO_FI:https://ko-fi.com/junminlee2004"]
---

**No CPU emulation, no GPU emulation, no GPU command translation, no shader recompiler, no reading and/or writing PM4:** 

GRRport executes the x86-64 instructions in the Gravity Rush Remastered game executable natively on PC (for CPUs that don't support SSE4a, BMI1, LZCNT, F16C, MOVBE, those instructions are patched AOT with equivalent instructions compatible for that CPU by using trampolines - this is NOT CPU emulation since the executable is still x86-64 and is executed natively on your x86-64 CPU on PC.)

**The game's graphics were completely rewritten for PC** via a native Vulkan renderer (the game's render passes have been rebuilt as its own Vulkan code: `renderer.cpp, ssao.cpp, dof.cpp, exposure.cpp, particles.cpp, comics.cpp, screen.cpp` etc.) in `src/graphics/grrport/grr` that runs **handwritten (`src/graphics/grrport/grr/shaders`) GLSL shaders** that recreate visuals produced by the original GCN shaders.
