---
repo: "metosin/tilakone"
name: "tilakone"
description: "Simple finite state machines (FSM) and statecharts in Clojure"
readmeQualityOk: true
url: "https://github.com/metosin/tilakone"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
topics: ["clojure", "clojure-library", "fsm-library", "finite-state-machine", "metosin-deprecated"]
stars: 203
forks: 19
openIssues: 3
closedIssues: 31
watchers: 13
contributors: 19
recentReleases: 0
createdAt: "2018-08-12T22:33:29Z"
lastCommitAt: "2026-12-14T19:54:25Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 40
maintainers: ["Deraen"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b79f92787e8b9d7b7c9e078132280543dcd7a8aca98934e375d9421b4a11b20/metosin/tilakone"
---

# tilakone

Simple finite state machines (FSM) and [statecharts](https://statecharts.dev/) in Clojure.

The machine is plain data, the current state lives in your own data, and
what the guards and actions mean is up to your functions. Tilakone has no
event loop and no runtime of its own: a signal goes in, a new value
comes out. It's built with the learnings from
[Malli](https://github.com/metosin/malli) and
[Reitit](https://github.com/metosin/reitit): definitions as data, compiled
once for speed, and validated with schemas.

Start with a flat FSM; add [substates and parallel states](#statecharts)
when the process needs them.

> **Warning**
>
> This README documents the **unreleased** 1.0 rewrite on the default branch, used
> as a git dependency until it's released: see [Status](#status). The latest
> release on Clojars, `0.0.4`, has a different API, and the examples below won't
> work with it. **Using 0.0.4? See [README-0.0.4.md](https://github.com/metosin/tilakone/blob/HEAD/README-0.0.4.md).** To upgrade,
> including data stored with 0.0.4, see
> [docs/upgrading-from-0.0.4.md](https://github.com/metosin/tilakone/blob/HEAD/docs/upgrading-from-0.0.4.md).
