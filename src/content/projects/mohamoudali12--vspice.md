---
repo: "MohamoudAli12/Vspice"
name: "Vspice"
description: "A modern, open-source, cross-platform, Verilog-A, and SPICE simulator frontend, featuring simple GUI, powerful CLI, and MCP server."
readmeQualityOk: true
url: "https://github.com/MohamoudAli12/Vspice"
language: "Odin"
languages: ["Odin", "C"]
languagePcts: [64, 20]
topics: ["analog-circuit", "analog-electronics", "ngspice", "simulator", "spice", "xyce"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-11-21T13:32:32Z"
lastCommitAt: "2026-12-28T12:14:33Z"
lastReleaseAt: "2026-12-28T06:36:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 47
maintainers: ["MohamoudAli12"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b9406028e77952850c2d94b8fedb9aff02292348acb9f79bde6b9d190471552/MohamoudAli12/Vspice"
---

# Vspice

Vspice is a modern, fast, open-source, cross-platform simulation frontend for SPICE and Verilog-A,
complete with built-in Lua scripting.

Vspice uses [ngspice](https://ngspice.sourceforge.io),
[Xyce](https://xyce.sandia.gov) or [VACASK](https://codeberg.org/arpadbuermen/VACASK) as the simulation engine.

It is built both for engineers coming from tools like LTspice or QSPICE and for newcomers learning how to
model analog circuits and build a strong mental model of how they work.

I think you will enjoy using Vspice.

## Install

Prebuilt binaries for Linux (x86_64, arm64), macOS (universal) and Windows are on the releases
page. Its pre-releases named `nightly-…` are automatic builds of the newest changes, which may
be unstable. To build from source you need only the [Odin](https://odin-lang.org) compiler (raylib
comes with it and is linked statically):

```sh
make            # ./vspice
make install    # into ~/.local/bin
```
