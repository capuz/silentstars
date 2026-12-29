---
repo: "jdahlin/vroom"
name: "vroom"
description: "C/C++ compiler and toolchain aimed at speed"
readmeQualityOk: true
url: "https://github.com/jdahlin/vroom"
language: "C++"
languages: ["C++"]
languagePcts: [81]
topics: ["compiler", "spec-driven-development", "toolchain"]
stars: 5
forks: 0
openIssues: 4
closedIssues: 9
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-11-10T11:15:31Z"
lastCommitAt: "2026-12-29T18:02:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 50
maintainers: ["jdahlin"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbc6dc327988aeeed38d1e54e0cbb1c4ad4effc0e5497f7ea5ff0d676b863915/jdahlin/vroom"
---

vroom has its own compiler, assembler and linker. It does not use LLVM's libraries, and needs no clang when it runs. The compiler driver is `v++`. It takes clang's command line, and clang is the reference for how it should behave.

It is **not released yet**. On x86-64 Linux it builds large real programs, Chromium's `headless_shell`, V8, WebKit and PostgreSQL among them. Other platforms are further behind; the tables below say how far.

## Status

As of 2026-12-27. Checked by compiling for each target with `main`, and against that day's [CI run](https://github.com/jdahlin/vroom/actions/runs/52112273960), where every job passed. Linux arm64 is from the [CI run](https://github.com/jdahlin/vroom/actions/runs/52175697247) of [#1760](https://github.com/jdahlin/vroom/pull/1760).
