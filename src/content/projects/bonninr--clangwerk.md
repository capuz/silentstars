---
repo: "bonninr/clangwerk"
name: "clangwerk"
description: "Ultrafast compiling for Clang"
readmeQualityOk: true
url: "https://github.com/bonninr/clangwerk"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [59, 23]
stars: 31
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-28T03:16:59Z"
lastCommitAt: "2026-12-28T12:44:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["bonninr"]
openGraphImageUrl: "https://opengraph.githubassets.com/4909dacc3df8d8014230d8aec8900915a5ce9b8bc28338b80ff0fe23620d1c81/bonninr/clangwerk"
---

# Clangwerk: ultrafast compiling for Clang

Clangwerk is an optimized fork of Clang. It adds techniques seen in [FTLC](https://github.com/rysana-os/ftlc) and several improvements of its own, and builds RocksDB, a project of 351 files, **10 times faster** than standard Clang in debug mode. After you edit a function the new program is ready in **0.14 to 0.34 s**, up to **17 times faster**.

It consists of four patches to Clang 23, a server that keeps parsed headers in memory between builds, the [TPDE](https://github.com/tpde2/tpde) code generator and the [mold](https://github.com/rui314/mold) linker. You call it like a compiler, with your flags and all your source files.

Clangwerk keeps the Clang front end, which thousands of contributors have worked on since 2007, and the standard library already on your system. Code that compiles with Clang needs no changes. The patches add about 260 lines.

Clangwerk is self-hosted. It compiles its own source code into a compiler that builds RocksDB correctly. We develop it this way. An edited function gives a new compiler in **0.3 s**.
