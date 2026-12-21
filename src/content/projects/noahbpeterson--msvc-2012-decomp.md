---
repo: "NoahBPeterson/MSVC-2012-Decomp"
name: "MSVC-2012-Decomp"
description: "Matching decompilation of Visual C++ 2012's back end (c2.dll 17.00.61030)"
readmeQualityOk: true
url: "https://github.com/NoahBPeterson/MSVC-2012-Decomp"
homepage: "https://noahbpeterson.github.io/MSVC-2012-Decomp/"
language: "C++"
languages: ["C++"]
languagePcts: [95]
stars: 6
forks: 12
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2026-12-17T21:31:14Z"
lastCommitAt: "2026-12-21T10:38:40Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 65
maintainers: ["NoahBPeterson", "ichxorya", "fo4sf"]
openGraphImageUrl: "https://opengraph.githubassets.com/6886467f86c79bdb3af314833d89a0d38abb6479cc8eb888037c725de12640ca/NoahBPeterson/MSVC-2012-Decomp"
---

# MSVC-2012-Decomp

[Progress](https://noahbpeterson.github.io/MSVC-2012-Decomp/) | [How to contribute](https://github.com/NoahBPeterson/MSVC-2012-Decomp/blob/HEAD/AGENTS.md) | [Forcing the compiler's choices](https://github.com/NoahBPeterson/MSVC-2012-Decomp/blob/HEAD/AGENTS.md#forcing-c2force)

Rebuilding the back end of Visual C++ 2012 as readable C++ that compiles to the same machine code.

The target is `c2.dll` 17.00.61030, the x64 version (`VC/bin/x86_amd64/c2.dll`): the program that turns what the C++
front end understood into x64 instructions. It picks the registers, orders the instructions, shares the expressions and
places the blocks. If you are matching a program that was built with this compiler and a function will not come out
right, the reason is in here.

**State:** just started. A handful of functions are done; the tools work. [`docs/PLAN.md`](https://github.com/NoahBPeterson/MSVC-2012-Decomp/blob/HEAD/docs/PLAN.md) says what
comes first and how far this can realistically go.
