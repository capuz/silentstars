---
repo: "jplevyak/pyc"
name: "pyc"
description: "Native code compiler for Python wthout type annotations."
readmeQualityOk: true
url: "https://github.com/jplevyak/pyc"
homepage: "http://pyc-lang.org"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [43, 37]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 3
recentReleases: 5
createdAt: "2014-09-22T22:56:03Z"
lastCommitAt: "2026-12-26T23:40:41Z"
lastReleaseAt: "2026-11-27T21:51:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 89
undervaluedScore: 82
maintainers: ["jplevyak"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bd070141e06ad1a552951b1475d84e21c2743de016f06617097e5220e03b3e5/jplevyak/pyc"
---

# pyc — Python Compiler

**Website: [pyc-lang.org](https://pyc-lang.org)** · [Releases](https://github.com/jplevyak/pyc/releases)

**pyc** is a whole-program, statically typed compiler for Python 3. It infers a type for every
value in the program with interprocedural flow analysis (IFA), then emits C (or LLVM IR) and
compiles it to a stand-alone native binary with no Python runtime dependency.

The goal is **CPython semantics** for programs that can be typed without boxing: a compiled
program prints what CPython prints, or pyc refuses it at compile time. Where pyc accepts a
Python idiom that strict static typing cannot express exactly, the accommodation is named, warns
when it changes behaviour, and is refused under `--strict` (see [Modes](#modes)).
