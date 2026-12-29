---
repo: "guychai/bode"
name: "bode"
description: "A JavaScript engine and Node.js runtime written from scratch in Blood"
readmeQualityOk: true
url: "https://github.com/guychai/bode"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-25T02:02:39Z"
lastCommitAt: "2026-12-29T22:55:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 37
maintainers: ["guychai"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecbaa6047e64b31958661bb95f928d7082c83b24686f81b917726c087ccc9863/guychai/bode"
---

# bode

A JavaScript engine and Node.js-compatible runtime written from scratch in
[Blood](https://blood-lang.org). No V8, no QuickJS: the lexer, parser, bytecode
compiler, VM, garbage collector and built-ins are all Blood.

Correctness is measured against [test262](https://github.com/tc39/test262) for the engine
and against Node's own `test/` suite for the runtime. The compatibility target is
**Node.js 26 (LTS)**: its APIs and its `v26.x` test suite. The test tooling itself runs on
Node 26 (pinned in `mise.toml`).

## Status

Pre-alpha: do not run anything important on it.
