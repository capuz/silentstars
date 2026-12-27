---
repo: "tinyactors-dev/tinyactors"
name: "tinyactors"
description: "The tinyactors monorepo"
readmeQualityOk: true
url: "https://github.com/tinyactors-dev/tinyactors"
homepage: "https://tinyactors.dev"
language: "C"
languages: ["C", "JavaScript"]
languagePcts: [36, 29]
topics: ["actors", "statecharts", "systems-programming", "wasm"]
stars: 13
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-09-11T18:44:59Z"
lastCommitAt: "2026-12-27T10:40:14Z"
lastReleaseAt: "2026-10-15T17:41:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 44
maintainers: ["claude", "ampagent", "dhamidi"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9ed851e35970d56962f21c38a475a9a744a0ff82b862f65d981bd8ac5982246/tinyactors-dev/tinyactors"
---

# Tinyactors

Tinyactors is an implementation of actor system based on the [SCXML](https://w3.org/TR/scxml) standard.

It is tiny, because it doesn't perform I/O, use threads, or directly allocate memory: the core is libc-free.

This design is chosen to make it easy to embed Tinyactors into existing runtimes, which
have already made decisions about all of these things.

Tinyactors just bring a robust implementation of the semantics to the table, usable everywhere:

- in the browser through a wasm-freestanding target,
- in your favorite programming language through bindings of the native binary,
- in games, because the implementation is resource-efficient.

The actor model makes modeling distributed systems much more tractable than purely
imperative code, or sequential code written in an functional style with async/await.

There purposely is no "let's pretend code is sequential" API for Tinyactors: you'll have
to model states and transitions explicitly.

Thanks to the statecharts formalism, you can safely compose multiple state machines without
drowning in a combinatorial explosion of states and transitions.
