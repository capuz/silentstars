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
stars: 65
forks: 17
openIssues: 614
closedIssues: 600
watchers: 0
contributors: 13
recentReleases: 10
createdAt: "2026-11-29T23:11:12Z"
lastCommitAt: "2026-12-29T13:26:45Z"
lastReleaseAt: "2026-12-29T11:55:16Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 40
maintainers: ["gidoly", "JucanAndreiDaniel"]
openGraphImageUrl: "https://opengraph.githubassets.com/20096d7aec21ee751599878d30f1856cec065c46906a610883082f4c90f7b903/scarletnx/xspe"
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
