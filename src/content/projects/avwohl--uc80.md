---
repo: "avwohl/uc80"
name: "uc80"
description: "A C compiler for the Z80 processor and CP/M. It optimizes for small code size, and it made smaller binaries than z88dk in all 47 tests of a public test suite."
readmeQualityOk: true
url: "https://github.com/avwohl/uc80"
homepage: "https://github.com/avwohl/uc80"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["c", "compiler", "cpm", "python", "retro-computing", "z80"]
stars: 15
forks: 2
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-12-18T09:51:29Z"
lastCommitAt: "2026-12-16T16:46:58Z"
lastReleaseAt: "2026-05-23T11:24:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 55
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8a1e985cc00c3e0bdeabe8ed4e8529a5162aba2cf76221ac09c9a54f3376f17c/avwohl/uc80"
---

# uc80 - ANSI C Compiler for Z80

A C compiler targeting the Z80 processor and CP/M operating system.
Produces assembly compatible with the [um80](https://github.com/avwohl/um80_and_friends) assembler and linker toolchain.

## Installation

```
pip install uc80
```

Or from source:
```
pip install -e .
```

Installing uc80 also installs the um80 assembler and ul80 linker.

## Quick Start

```bash
# Compile, assemble, and link a C program
LIB=$(uc80 --print-lib-dir)
uc80 hello.c -o hello.mac
um80 hello.mac -o hello.rel
ul80 hello.rel $LIB/libc.lib $LIB/runtime.lib -o hello.com
```

`uc80 --print-lib-dir` prints the library directory. In a git checkout, run
`uc80 --build-libs` once first. Details are in [docs/libraries.md](https://github.com/avwohl/uc80/blob/main/docs/libraries.md).

For the smallest binaries, compile all `.c` files in one invocation, so uc80
can optimize the whole program. Separate compilation needs `--no-whole-program`
and `crt0.rel`; see [docs/compiler_options.md](https://github.com/avwohl/uc80/blob/main/docs/compiler_options.md).
