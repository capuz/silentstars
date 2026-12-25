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
stars: 40
forks: 14
openIssues: 464
closedIssues: 504
watchers: 1
contributors: 12
recentReleases: 6
createdAt: "2026-11-29T23:11:12Z"
lastCommitAt: "2026-12-25T03:54:54Z"
lastReleaseAt: "2026-12-12T22:25:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 45
maintainers: ["gidoly", "fuddlesworth", "odntht"]
openGraphImageUrl: "https://opengraph.githubassets.com/013fe2a544169b9758f530e4794ead09055397ff9cf2bdc988829cbdeda5e20a/scarletnx/xspe"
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
