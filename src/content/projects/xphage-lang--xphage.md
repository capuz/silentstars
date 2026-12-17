---
repo: "xphage-lang/XPhage"
name: "XPhage"
description: "The XPhage programming language. https://xphage-lang.github.io/book"
readmeQualityOk: true
url: "https://github.com/xphage-lang/XPhage"
homepage: "https://xphage-lang.github.io/"
language: "C++"
languages: ["C++"]
languagePcts: [79]
stars: 47
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-02-12T06:51:25Z"
lastCommitAt: "2026-12-17T10:23:50Z"
lastReleaseAt: "2026-12-15T13:41:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 50
maintainers: ["cybernahid-dev", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/446f6cda0677eff9d803722556210d73f31212e1057552b56257e07f39cd32d9/xphage-lang/XPhage"
discussionCount: 0
---

**[Documentation](https://github.com/xphage-lang/XPhage/blob/HEAD/docs/manual.md) · [Language Reference](https://github.com/xphage-lang/XPhage/blob/HEAD/docs/reference/language.md) · [Packages](https://xphage-lang.github.io/Spore) · [Releases](https://github.com/xphage-lang/XPhage/releases) · [Changelog](https://github.com/xphage-lang/XPhage/blob/HEAD/CHANGELOG.md)**

---

## What is XPhage?

**XPhage** is a compiled, statically-typed, multi-paradigm programming language with **three main backends that must all agree** — a C++17 transpiler, an IR-based code generator (XIL), and a native **LLVM** backend — plus Lysogen, XPhage's own native backend (`--backend=lysogen`, x86_64 and AArch64 Linux). The same program produces the same observable behaviour on the three main backends; the golden test suite (483 transpiler / 484 LLVM / 483 XIL checks) enforces it on every change, and the same suite runs on Lysogen (483 checks: 477 output-parity, 6 named-diagnostic allowlist for constructs Lysogen rejects explicitly — event emit/absorb, a non-constant global initializer, one closure conversion — plus a 58-check Lysogen native harness).
