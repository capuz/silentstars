---
repo: "jbush001/NyuziToolchain"
name: "NyuziToolchain"
description: "Port of LLVM/Clang C compiler to Nyuzi parallel processor architecture"
readmeQualityOk: true
url: "https://github.com/jbush001/NyuziToolchain"
language: "C++"
languages: ["C++", "LLVM"]
languagePcts: [41, 29]
topics: ["llvm", "clang", "gpgpu", "toolchain", "compiler"]
stars: 67
forks: 30
openIssues: 31
closedIssues: 74
watchers: 10
contributors: 4
recentReleases: 0
createdAt: "2013-04-15T16:05:17Z"
lastCommitAt: "2026-12-13T18:13:51Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 94
undervaluedScore: 28
maintainers: ["jbush001"]
openGraphImageUrl: "https://opengraph.githubassets.com/afcf38224dfad43ace47b56d8e19e9c72791fa1dc3cb5422a343d47ef377c3c4/jbush001/NyuziToolchain"
---

This is a toolchain for a parallel processor architecture called
[Nyuzi](https://github.com/jbush001/NyuziProcessor), based on
[LLVM](http://llvm.org/).  It includes a C/C++ compiler (clang), assembler,
linker and debugger (lldb).

While this project includes a C/C++ compiler, the LLVM backend can support
any language.

Questions or issues can be directed to the [mailing list](https://groups.google.com/forum/#!forum/nyuzi-processor-dev) or...

# Building

The NyuziProcessor repository README has instructions for building this as
well. These instructions are only necessary if you want to build this
separately.

## Required Software

The following sections describe how to install these packages.

- gcc 4.8+ or Apple clang 4.2+
- cmake 3.5+
- python 2.7
- libxml (including headers)
- zlib (including headers)
- bison 2.7+
- flex 2.5+
- swig 3.0.11+ (http://www.swig.org/) with python wrappers
- libedit (http://thrysoee.dk/editline/)
- ncurses
- ninja 1.3+
