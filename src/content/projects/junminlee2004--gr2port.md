---
repo: "junminlee2004/GR2port"
name: "GR2port"
description: "An unofficial, full-native PC port for Gravity Rush 2 on Windows, Linux, and macOS"
readmeQualityOk: true
url: "https://github.com/junminlee2004/GR2port"
language: "C++"
languages: ["C++"]
languagePcts: [95]
stars: 312
forks: 7
openIssues: 7
closedIssues: 60
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-04T17:44:06Z"
lastCommitAt: "2026-12-01T23:29:53Z"
lastReleaseAt: "2026-11-16T04:55:49Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 29
maintainers: ["junminlee2004"]
openGraphImageUrl: "https://opengraph.githubassets.com/04bfe01e00035c16617238df290554f04d2c6295896a3a917b08287affc2b9a3/junminlee2004/GR2port"
fundingLinks: ["KO_FI:https://ko-fi.com/junminlee2004"]
discussionCount: 2
---

**No CPU emulation, no GPU emulation, no GPU command translation, no shader recompiler, no reading and/or writing PM4:** 

GR2port executes the x86-64 instructions in the Gravity Rush 2 game executable natively on PC (for CPUs that don't suppport SSE4a, AVX2, BMI1, F16C, MOVBE, those instructions are patched AOT with equivalent instructions compatible for that CPU by using trampolines - this is NOT CPU emulation since the executable is still x86-64 and is executed natively on your x86-64 CPU on PC, and the overhead is incomparable to a JIT patcher, or completely emulating the PS4 CPU, or recompiling the game executable - the one exception is macOS, which requires statically recompiling the game's x86-64 executable and modules to an arm64 library and a separate native runtime for running that recompiled library without relying on an interpreter. Additionally, only 5 functions out of 37,271 are translated via a JIT).
