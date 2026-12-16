---
repo: "aryx/IX"
name: "IX"
description: "A complete computer system in small, readable OCaml programs: a kernel, a shell, C and ML compilers, an editor, a windowing system and more."
readmeQualityOk: true
url: "https://github.com/aryx/IX"
homepage: "https://aryx.github.io/IX/"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [83]
stars: 14
forks: 3
openIssues: 1
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-09-21T09:10:17Z"
lastCommitAt: "2026-12-16T14:31:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 49
maintainers: ["aryx"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ac7a75e265d2aa1b094e1c13f7ddc14f437c310ff113b1fd76373a7284b70c4/aryx/IX"
---

# <img src="https://raw.githubusercontent.com/aryx/IX/HEAD/docs/logo.svg" alt="IX" height="48">

**A whole computer system in small, readable OCaml programs: a kernel,
a shell, C and ML compilers, an assembler and a linker, an editor, a
windowing system, a web browser, a build system, a database, version
control, and more.** It boots on real hardware: the
[Raspberry Pi](https://www.raspberrypi.com/), a computer anyone can
afford, and on its own emulator.

Website: **[aryx.github.io/IX](https://aryx.github.io/IX/)**, with a
[code map](https://aryx.github.io/IX/codemap.html) of the whole
repository to explore in the browser ([below](#the-code-map)), and
the system itself [running in a page](#two-sizes-of-each-program-m-ix-and-t-ix).

IX is a way to learn how a computer system works, end to end, by
reading its code. Each part of the system is a separate program, and
each program is small enough to read in a few sittings. None of them
is a toy, though. The compiler makes real ARM binaries. The kernel
runs a real operating system's user programs, up to its windowing
system and the network, and it boots on a real Raspberry Pi. IX's
emulator runs the same binaries and the same kernel.
