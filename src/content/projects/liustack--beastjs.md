---
repo: "liustack/beastjs"
name: "beastjs"
description: "The fastest pure Go JavaScript engine for rendering React."
readmeQualityOk: true
url: "https://github.com/liustack/beastjs"
homepage: "https://tifago.com/beastjs"
language: "Assembly"
languages: ["Assembly"]
languagePcts: [63]
topics: ["golang", "js-runtime", "jsx-renderer", "purego", "javascript-engine", "react", "ssr", "interpreter", "javascript", "server-side-rendering"]
stars: 65
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-13T21:36:06Z"
lastCommitAt: "2026-12-22T20:21:06Z"
lastReleaseAt: "2026-11-19T10:26:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 43
maintainers: ["liustack"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1418038671/5681a4c2-0b0b-456d-b6a5-c38bee71694d"
---

Your Go server renders React pages itself, faster than C QuickJS on the same code, in one static binary with no cgo and no Node process beside it.

It is for Go programs that need to run JavaScript, such as rendering React on the server. The engine runs ES2023 with modules, async generators, proxies, BigInt, and `Intl` in every Chromium locale and `Temporal`, both built in. It is built for [tifa](https://github.com/liustack/tifa), a Go framework for React pages.

It is an engine, not Node: there is no `require`, `fs` or `process`. Code from npm runs unchanged once it is bundled as for a browser, as React is.

## How fast

CPU time of one render of the server bundles of tifa's apps, on one core, as a multiple of liustack/beastjs (lower is faster):
