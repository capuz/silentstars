---
repo: "amritk/nish"
name: "nish"
description: "Native Instruction Static Host AKA Turbo Typescript. A fast subset of typescript without the encumbrance of javascript."
readmeQualityOk: true
url: "https://github.com/amritk/nish"
homepage: "https://nishlang.com"
language: "TypeScript"
languages: ["TypeScript", "LLVM"]
languagePcts: [42, 39]
topics: ["llvm-ir", "performance", "static", "typescript"]
stars: 29
forks: 0
openIssues: 708
closedIssues: 1518
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-09-06T08:28:53Z"
lastCommitAt: "2027-01-02T09:40:38Z"
lastReleaseAt: "2027-01-01T18:25:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 46
maintainers: ["amritk", "DemonHa", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/065de9b27022bf64325b080d5e033482d182b8571bcc149166de7fc83265836c/amritk/nish"
fundingLinks: ["GITHUB:https://github.com/amritk"]
discussionCount: 0
---

# Nish

**Native Instruction Static Host AKA Turbo Typescript. A fast subset of typescript without the encumbrance of javascript.**

**An ahead-of-time compiler for a strictly static subset of TypeScript — LLVM IR in the middle, native binaries at the end. No interpreter, no garbage collector, nothing to ship beside the executable.**

**[nishlang.com](https://nishlang.com/)** · [Get started](https://nishlang.com/getting-started/installation) · [Language reference](https://nishlang.com/reference/language) · [Changelog](https://nishlang.com/reference/changelog)

---

You write `.ts` files with the syntax you already know. Nish checks that every
value has one fixed type and memory layout, refuses everything dynamic
(`any`, prototypes, `eval`, exceptions), and emits LLVM IR that `clang` turns
into a small native binary for x86_64, ARM64 or WebAssembly. The compiler is
itself written in Nish.

```
TypeScript source ──▶ lexer + parser ──▶ validator + checker ──▶ LLVM IR (.ll) ──▶ clang ──▶ native binary
```
