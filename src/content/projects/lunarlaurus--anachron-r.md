---
repo: "LunarLaurus/anachron-r"
name: "anachron-r"
description: "Recompiled period compilers and tools for byte-matching decompilation"
readmeQualityOk: true
url: "https://github.com/LunarLaurus/anachron-r"
language: "C"
languages: ["C", "Python"]
languagePcts: [46, 36]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-24T22:45:08Z"
lastCommitAt: "2026-12-27T16:41:29Z"
lastReleaseAt: "2026-12-25T05:33:24Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 19
maintainers: ["Meridian-Lex", "LunarLaurus"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a9dd32aedd9260e81f401be8496bbf23ba804357073c1fd18d8d296095ec199/LunarLaurus/anachron-r"
---

# Anachron-R

Anachron-R turns old compilers into native programs for today's Linux and Windows, so that a matching decompilation can
compile with the exact compiler a 1990s program was built with, quickly, without DOSBox or Wine. It also carries
tools for matching 16-bit DOS and Windows programs function by function.

You bring the compiler. Nothing from Microsoft or Borland is in this repository: each build reads your own copy of the
compiler and translates its machine code into C, which is then compiled for the host. That output contains translated
compiler code, so built programs stay private and are never published.

## What it offers

Each program is named after the compiler it is made from, its product and version with `-r`. Compilers are built by
`build.sh`, `build-msc6.sh`, `build-borland.sh` or `tools/recompile.py`: see [docs/microsoft.md](https://github.com/LunarLaurus/anachron-r/blob/HEAD/docs/microsoft.md) and
[docs/borland.md](https://github.com/LunarLaurus/anachron-r/blob/HEAD/docs/borland.md).
