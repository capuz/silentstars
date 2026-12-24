---
repo: "scarletnx/xspe"
name: "xspe"
description: "Universal meta-recompiler entirely in Common Lisp"
readmeQualityOk: true
url: "https://github.com/scarletnx/xspe"
homepage: "https://scarletnx.github.io/manual/xspe/"
language: "Common Lisp"
languages: ["Common Lisp"]
languagePcts: [87]
topics: ["emulation", "ps3", "ps5", "recompilation", "recompiler", "switch", "meta-recompiler"]
stars: 12
forks: 11
openIssues: 452
closedIssues: 459
watchers: 0
contributors: 12
recentReleases: 5
createdAt: "2026-11-29T23:11:12Z"
lastCommitAt: "2026-12-24T10:48:53Z"
lastReleaseAt: "2026-12-12T22:25:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 66
maintainers: ["fuddlesworth"]
openGraphImageUrl: "https://opengraph.githubassets.com/f609983e99b3a44d2c1720abfde787a50d7c788bc90704352bdb2877f75e0753/scarletnx/xspe"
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
