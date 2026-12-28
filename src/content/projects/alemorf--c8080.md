---
repo: "alemorf/c8080"
name: "c8080"
description: "C compiler for i8080 compatible microprocessors"
originalDescription: "C compiler for i8080 compatible microprocessors"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/alemorf/c8080"
language: "C++"
languages: ["C++", "C"]
languagePcts: [62, 37]
stars: 41
forks: 4
openIssues: 1
closedIssues: 1
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2024-09-03T18:24:35Z"
lastCommitAt: "2026-12-28T13:34:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 62
undervaluedScore: 42
maintainers: ["alemorf"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec9606bb521224d1ea6367ac17dd0a5ca848b92ba5da4e7dd239187acf897f7e/alemorf/c8080"
---

# c8080

**C8080** is an optimizing cross-compiler for **C** targeting **КР580ВМ80А, 8080, and Z80** microprocessors. Its key feature is computing the addresses of all local (stack) variables at compile time, which significantly reduces code size and improves performance. The classic model is also supported, in which the addresses of local variables are computed relative to the stack pointer SP at program runtime. In this case, recursion becomes available.

The compiler also supports the **C--** language, an “assembler with C syntax”. All processor registers (a, b, c, d, e, h, l, bc, de, hl, sp) are available as ordinary variables, and 8080 instructions are written as assignments and function calls. The language is useful for reverse engineering: a program compiles into a binary file that is byte-for-byte identical to the original, and C-- (unlike assembler) is much easier to read and modify. It also suits tasks where every cycle and every byte matters: BIOS, interrupt handlers, ROM-resident code, and dense game loops. An example is in the repository: examples/micro80/micro80.c.

## Download executable files

Prebuilt binaries are in the root of the repository:
