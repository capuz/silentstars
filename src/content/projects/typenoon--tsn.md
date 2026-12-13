---
repo: "typenoon/tsn"
name: "tsn"
description: "A TypeScript subset compiled ahead-of-time to native executables via C"
readmeQualityOk: true
url: "https://github.com/typenoon/tsn"
homepage: "https://tsn.build"
language: "C"
languages: ["C", "TypeScript"]
languagePcts: [47, 37]
topics: ["aot", "c", "compiler", "native", "nodejs", "rust", "typescript"]
stars: 21
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-13T06:58:47Z"
lastCommitAt: "2026-12-13T18:19:03Z"
lastReleaseAt: "2026-12-13T17:47:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 45
maintainers: ["TennyZhuang", "stamp-build[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/82db5b85aad32d805e594aee32b4234acbd9532ca56189969f994d33699b3aa7/typenoon/tsn"
---

Write expressive TypeScript — without paying the JavaScript VM runtime tax or rewriting your application in a systems language.

`tsn` is a static subset of TypeScript and an ahead-of-time compiler written in Rust. Its front end is [tsrs](https://github.com/typenoon/tsrs) (our fork of [oxc-project/tsrs](https://github.com/oxc-project/tsrs), the Rust port of the TypeScript 7 checker); its back end lowers whole-program typed IR to portable C, which `gcc` or `clang` compiles into a standalone native executable.

---
