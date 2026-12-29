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
openIssues: 95
closedIssues: 156
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2018-05-19T08:31:15Z"
lastCommitAt: "2026-12-29T16:58:19Z"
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

pcc compiles Python programs to native executables that run without CPython
or libpython. **pcc0** is the compiler running on CPython, invoked as `pcc`
from a checkout. **pcc1** is the native compiler that pcc0 builds from the
same source. Both use pcc's own code generator, linker and runtime by default.

- **Get started** · [Install](#install) · [Quick start](#quick-start) · [Compile C](#compile-c)
- **Check support** · [Current status](#where-pcc-stands) · [Python semantics](#python-semantics) · [Packages](#packages) · [Performance](#performance)
- **Inside pcc** · [How it works](#how-it-works) · [Self-hosting](#self-hosting) · [Threads without a GIL](#garbage-collection)
- **[Beyond CPython](#beyond-cpython)** · [Virtual threads](#virtual-threads) · [Value types](#value-types) · [Metal kernels](#gpu-kernels) · [Proofs](#proofs)
