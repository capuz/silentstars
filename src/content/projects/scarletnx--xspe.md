---
repo: "scarletnx/xspe"
name: "xspe"
description: "Universal meta-recompiler entirely in Common Lisp"
readmeQualityOk: true
url: "https://github.com/scarletnx/xspe"
homepage: "https://scarletnx.github.io/manual/xspe/"
language: "Common Lisp"
languages: ["Common Lisp"]
languagePcts: [89]
topics: ["emulation", "ps3", "ps5", "recompilation", "recompiler", "switch", "meta-recompiler"]
stars: 10
forks: 6
openIssues: 263
closedIssues: 349
watchers: 0
contributors: 11
recentReleases: 3
createdAt: "2026-11-29T23:11:12Z"
lastCommitAt: "2026-12-20T09:37:18Z"
lastReleaseAt: "2026-12-12T22:25:31Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 91
undervaluedScore: 64
maintainers: ["fuddlesworth"]
openGraphImageUrl: "https://opengraph.githubassets.com/039325f1e40a5188b1192838bb23c98d045e88d5aa832dd306f53851e4a5d9f9/scarletnx/xspe"
---

# xspe

A meta-recompiler: a program that makes recompilers. Each ISA and machine is
described once, from its specification, as a behaviour description in Common
Lisp (`src/`). At build time **ctil**, the Clisp TranspILer (`tools/ctil/`),
lowers the descriptions to C99 and generates from them a recompiler for the
chosen guest/host pair, so every ISA can play guest or host.
[docs/why.md](https://github.com/scarletnx/xspe/blob/HEAD/docs/why.md) says why it is made this way, and
[docs/machines.md](https://github.com/scarletnx/xspe/blob/HEAD/docs/machines.md) lists the machines. The
[progress map](https://scarletnx.github.io/manual/xspe-progress/), made by the site's build from this
repository, shows how much of each ISA and machine is described.
