---
repo: "typenoon/tsn"
name: "tsn"
description: "A TypeScript subset compiled ahead-of-time to native executables via C"
readmeQualityOk: true
url: "https://github.com/typenoon/tsn"
homepage: "https://tsn.build"
language: "C"
languages: ["C", "TypeScript"]
languagePcts: [44, 37]
topics: ["aot", "c", "compiler", "native", "nodejs", "rust", "typescript"]
stars: 159
forks: 6
openIssues: 2
closedIssues: 7
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-12-13T06:58:47Z"
lastCommitAt: "2026-12-27T10:37:26Z"
lastReleaseAt: "2026-12-14T00:17:03Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 94
undervaluedScore: 34
maintainers: ["TennyZhuang", "likun666661", "Mellonta"]
openGraphImageUrl: "https://opengraph.githubassets.com/b67a74e16d3878eeb2b5b017970a7ae925b203fc9d236164b32b15070f441794/typenoon/tsn"
---

Write expressive TypeScript — without paying the JavaScript VM runtime tax or rewriting your application in a systems language.

`tsn` is a static subset of TypeScript and an ahead-of-time compiler written in Rust. Its front end is [tsrs](https://github.com/typenoon/tsrs) (our fork of [oxc-project/tsrs](https://github.com/oxc-project/tsrs), the Rust port of the TypeScript 7 checker); by default `tsn run` / `tsn build` compiles straight to native machine code in-process via the zero-LLVM [0xtlt/forge](https://github.com/0xtlt/forge) backend for sub-second to few-second builds, while `--release` lowers whole-program typed IR to portable C (`gcc`/`clang -O2`) for maximum runtime speed and smallest binaries.

---
