---
repo: "IUCompilerCourse/python-student-support-code"
name: "python-student-support-code"
description: "Support for for students (Python)"
readmeQualityOk: true
url: "https://github.com/IUCompilerCourse/python-student-support-code"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 76
forks: 46
openIssues: 0
closedIssues: 24
watchers: 8
contributors: 13
recentReleases: 0
createdAt: "2021-08-19T21:49:14Z"
lastCommitAt: "2026-12-01T21:51:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 54
maintainers: ["jsiek", "emekoi", "ricky136973"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd392304715b238e9faa3da17e20c51a790d296e2cd969a33047fde1b332218d/IUCompilerCourse/python-student-support-code"
---

# python-student-support-code

Support code for students (Python version).

The `runtime.c` file needs to be compiled by doing the following
```
   gcc -c -g -std=c99 runtime.c
```
This will produce a file named `runtime.o`. The -g flag is to tell the
compiler to produce debug information that you may need to use
the gdb (or lldb) debugger.

On a Mac with an M1 (ARM) processor, use the `-arch x86_64` flag to
compile the runtime:
```
   gcc -c -g -std=c99 -arch x86_64 runtime.c
```

# Choosing the architecture

The test harness in `utils.py` reads the variable `arch` in your
`compiler.py`. If it is missing, the harness uses `'x86'`. The values
`'riscv'` and `'arm'` are reserved for the RISC-V and ARM back ends that
are in progress.

The assembly syntax tree is shared by all architectures (`asm_ast.py`;
`x86_ast.py` adds the x86-only `ByteReg`, and is still the module to import).
Each architecture has a printer (`x86_printer.py`), and `str()` of a node
uses the printer of the architecture chosen by `arch`.
