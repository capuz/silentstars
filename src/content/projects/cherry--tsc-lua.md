---
repo: "Cherry/tsc-lua"
name: "tsc-lua"
description: "The TypeScript 7 compiler, ported to Lua and run on LuaJIT"
readmeQualityOk: true
url: "https://github.com/Cherry/tsc-lua"
homepage: "https://tsc-lua.jross.dev"
language: "Lua"
languages: ["Lua", "Go"]
languagePcts: [51, 35]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-18T19:25:28Z"
lastCommitAt: "2026-12-27T16:42:16Z"
lastReleaseAt: "2026-12-27T16:23:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 76
undervaluedScore: 28
maintainers: ["Cherry"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca58b69f95a105a0202d534ab9104f437fab8bbb3c94e186084b31bad4d6f9fb/Cherry/tsc-lua"
fundingLinks: ["GITHUB:https://github.com/Cherry", "CUSTOM:https://www.paypal.me/jamesross134"]
---

# tsc-lua

The TypeScript 7 compiler (`tsc`), ported to Lua and run on LuaJIT 2.1.

TypeScript 7 is the native port of the TypeScript compiler, written in Go. tsc-lua runs that exact compiler as Lua: the Go sources are translated by a purpose built Go to Lua transpiler (`transpiler/`), and run on a small Lua runtime that implements Go's semantics (`runtime/`). Because it is the same compiler, it reports the same diagnostics and emits the same output as `tsc` from TypeScript 7, and it is checked against TypeScript's own baseline test suite.

This is a for-fun project. It is much slower than the Go compiler; see [Benchmarks](#benchmarks).

> **Note**
>
> **Heads-up:** this project was primarily AI-authored. The transpiler, runtime, tooling, and this README were written by AI coding agents in interactive sessions, with a human operator directing the work, reviewing output, and validating it against TypeScript's conformance suite and real projects. Read the code before trusting it in production.
