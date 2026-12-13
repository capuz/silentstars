---
repo: "horsicq/CXAsm"
name: "CXAsm"
description: "Command-line assembler built on xxasm (x86, ARM, MIPS, M68K, PowerPC, Cell SPU)"
readmeQualityOk: true
url: "https://github.com/horsicq/CXAsm"
language: "CMake"
languages: ["CMake", "C"]
languagePcts: [53, 41]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-29T03:13:38Z"
lastCommitAt: "2026-12-13T18:14:54Z"
lastReleaseAt: "2026-11-30T15:38:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["horsicq"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d78b32f4a1e8150ec91fdcec5fb2ea8a9f61632ec30381dd4c940570ae54145/horsicq/CXAsm"
---

# CXAsm

CXAsm is a C11 command-line assembler that turns assembly into flat bytes.
It can write a binary file or format its output as hex, a C array, or a Python
bytes literal. Output contains no executable headers, object files, or relocations.

## Quick start

```sh
cxasm -a x64 -q -e 'nop'
# 90

cxasm -a arm64 -o program.bin program.asm
cxasm --list-architectures
```

| To | Use |
| --- | --- |
| Assemble a file | `cxasm -a x86 input.asm` |
| Read from standard input | `cxasm -a x86 -` |
| Assemble lines from the command line | `cxasm -e 'nop' -e 'nop'` |
| Write raw bytes to a file | `cxasm -o output.bin input.asm` |
| Print a C array | `cxasm -f c --var code input.asm` |

CXAsm prints spaced hex by default. With `-o`, it writes raw bytes by default.
Use `-f` to select an explicit format.
