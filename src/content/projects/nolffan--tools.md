---
repo: "nolffan/tools"
name: "tools"
description: "nolffan's decomp, extraction, and packing tools for lithtech games and monolith releases"
readmeQualityOk: true
url: "https://github.com/nolffan/tools"
homepage: "https://nolffan.github.io/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-13T23:40:02Z"
lastCommitAt: "2026-12-29T17:16:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 53
maintainers: ["nolffan"]
openGraphImageUrl: "https://opengraph.githubassets.com/a474561133964d622fa78e7b1cf578547c3b5ac692b36a8000f9f972cc303a26/nolffan/tools"
---

# tools/

Tools for reconstructing a binary from source until it compiles to the
bytes that shipped: matching, diffing, enumerating, scoring. They grew up in
[nolfsrc](https://github.com/nolffan/nolfsrc), the *No One Lives Forever*
reconstruction, were made target-driven in nolf2src (*No One Lives Forever
2*), and are carried by both and by cjacksrc (*Contract J.A.C.K.*) as their
`tools/`. The examples below still name NOLF2's binaries and paths; the
project's own `progress/targets.py` is what a tool reads. The three game
projects pin the same commit of these tools: a change to how they score is
made here, run against all three, and taken up by all three together, so
that one standard of proof holds for every game.

Everything here serves one of two jobs: building and running the game, or
proving, function by function, that the C++ in `src/` recompiles to exactly
the machine code that shipped. The tools are plain Python 3 with no
dependencies, plus a few shell scripts, a small C program and a Ghidra
script. The ones that disassemble use `objdump` (binutils), which the build
image has.
