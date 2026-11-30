---
repo: "mont127/AArchX"
name: "AArchX"
description: "A x86 to arm64 from scratch translator"
readmeQualityOk: true
url: "https://github.com/mont127/AArchX"
language: "C"
languages: ["C"]
languagePcts: [86]
stars: 36
forks: 3
openIssues: 0
closedIssues: 5
watchers: 3
contributors: 7
recentReleases: 10
createdAt: "2026-06-03T18:47:11Z"
lastCommitAt: "2026-11-30T15:19:04Z"
lastReleaseAt: "2026-10-26T10:39:54Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 45
maintainers: ["mont127", "devin-ai-integration[bot]", "spacedouut"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1258615464/2db536ea-73c8-45b7-a697-ea8328849df1"
discussionCount: 1
---

> **Warning**
>
> AArchX is experimental. Do not use it for production workloads.

AArchX takes an x86-64 macOS program, translates its machine code to arm64 and
runs it, the job Rosetta 2 does. Everything in between is its own: the Mach-O
loader, the x86 decoder, an interpreter, an arm64 JIT, a dynamic linker and the
system-call layer. It never calls Rosetta's translator, and on its benchmark
suite it is faster than Rosetta on most kernels.

Apple is ending general-purpose Rosetta after macOS 27. AArchX is an open,
inspectable alternative, and its native mode runs Intel programs against the
Mac's own arm64 frameworks, so they need no x86 system libraries at all.
