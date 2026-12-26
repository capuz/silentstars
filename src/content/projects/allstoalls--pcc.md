---
repo: "allstoalls/pcc"
name: "pcc"
description: "A native compiler for Python written in Python"
readmeQualityOk: true
url: "https://github.com/allstoalls/pcc"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["python", "c", "llvm", "compiler", "bootstrap", "garbage-collection", "virtual-threads"]
stars: 36
forks: 1
openIssues: 48
closedIssues: 75
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2018-05-19T08:31:15Z"
lastCommitAt: "2026-12-26T20:45:51Z"
lastReleaseAt: "2026-04-29T06:28:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 92
undervaluedScore: 52
maintainers: ["jiamo"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1ac0ffc2c39096643e4fe7ef9fe23293067ae04cc6d273c522f83a1b8aa86eb/allstoalls/pcc"
---

# pcc

**A Python compiler, written in Python, built to replace CPython.**

pcc compiles Python programs and the packages they use into native executables
that run without CPython or libpython. The goal is to take over the `python3`
role: the same language behavior and the same packages, on a compiler that can
rebuild itself.

pcc owns every step from source to machine code: the frontends, optimizer,
code generator, linker and runtime. It uses no external LLVM or C compiler, so
each layer can be read, changed and rebuilt. Compiled programs need only the
operating system's own libraries.

pcc is experimental and does not replace CPython yet.
[Where pcc stands](#where-pcc-stands) says what works today.
