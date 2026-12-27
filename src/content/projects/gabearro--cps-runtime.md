---
repo: "gabearro/cps-runtime"
name: "cps-runtime"
description: "CPS async runtime for Nim: transform-based async/await, lock-free futures, kqueue/epoll I/O, concurrency primitives, and an MT work-stealing scheduler."
readmeQualityOk: true
url: "https://github.com/gabearro/cps-runtime"
language: "Nim"
languages: ["Nim"]
languagePcts: [97]
stars: 15
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-02-25T16:25:59Z"
lastCommitAt: "2026-12-27T15:39:19Z"
lastReleaseAt: "2026-12-27T09:18:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 39
maintainers: ["gabearro"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9365f7070c800f87b5580827952ef9c806d9e216726bc4badd4e1186d978437/gabearro/cps-runtime"
---

# CPS Runtime

A high-performance async runtime for Nim built around continuation-passing style
(CPS) transformation. The `{.cps.}` macro splits procedures at `await`
points into explicit continuation steps, then runs those steps through a
trampoline without growing the native stack.

This repository is the foundation of the CPS ecosystem. It contains the
transform, futures, event loop, async I/O, concurrency primitives, and the
multi-threaded work-stealing runtime. Protocols such as TLS, HTTP, IRC, and
BitTorrent live in their own packages.

## Features

- Lock-free `CpsFuture[T]` and `CpsVoidFuture`
- Selector-based event loop using kqueue or epoll
- Async TCP, UDP, Unix sockets, files, DNS, subprocesses, and proxy tunnels
- Cancellation, races, timeouts, and future combinators
- Channels, broadcast/watch channels, task groups, signals, and async iterators
- Multi-threaded work-stealing scheduler and blocking thread pool
- Graceful shutdown and optional runtime tracing

## Requirements

- Nim 2.0 or newer
- macOS or Linux

## Install

```sh
nimble install https://github.com/gabearro/cps-runtime@2.1.5
```
