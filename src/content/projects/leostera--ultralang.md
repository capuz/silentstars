---
repo: "leostera/ultralang"
name: "ultralang"
description: "Agent-native, live-modifiable, model-checkable language for CPU/GPU"
readmeQualityOk: true
url: "https://github.com/leostera/ultralang"
homepage: "https://ultra.leostera.dev"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [41, 26]
topics: ["agentic-language", "agents", "lisp-machine", "model-checking", "plt", "programming-language", "quine", "smalltalk"]
stars: 87
forks: 8
openIssues: 10
closedIssues: 145
watchers: 1
contributors: 9
recentReleases: 6
createdAt: "2026-12-17T03:15:53Z"
lastCommitAt: "2026-12-26T23:46:55Z"
lastReleaseAt: "2026-12-25T12:13:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 40
maintainers: ["leostera", "gamenerds"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bcf8d831dbb945747f7b99ccba287db9b7dcd587f72f4e6323367545801668d/leostera/ultralang"
fundingLinks: ["GITHUB:https://github.com/leostera"]
---

# UltraLang

A self-hosted systems language that brings Smalltalk liveness, Erlang supervision, and TLA+-style model checking to standalone native binaries — compiled with zero external toolchains.

[Website](https://ultra.leostera.dev) · [Examples](https://ultra.leostera.dev/examples) · [Benchmarks](https://ultra.leostera.dev/benchmark) · [RFDs](https://github.com/leostera/ultralang/blob/HEAD/docs/rfds/) · [Agent Manual](https://github.com/leostera/ultralang/blob/HEAD/.agents/AGENTS.md)

---

## Why UltraLang exists

Most systems languages ask you to pick one tradition and give up the others. C and Rust give you bare-metal control, but treat running programs as opaque artifacts that must be stopped and replaced from the outside. Erlang gives you supervision trees and fault isolation, but runs on a bytecode VM. TLA+ lets you model-check state transitions before deployment, but the specification lives in a separate language that drifts away from the implementation.
