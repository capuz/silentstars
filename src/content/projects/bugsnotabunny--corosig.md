---
repo: "bugsnotabunny/corosig"
name: "corosig"
description: "Crossplatform (POSIX) library for using C++20 coroutines safely inside C library signal handlers"
readmeQualityOk: true
url: "https://github.com/bugsnotabunny/corosig"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-20T19:10:49Z"
lastCommitAt: "2026-12-26T20:38:04Z"
lastReleaseAt: "2026-08-16T13:57:43Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 61
maintainers: ["bugsnotabunny"]
openGraphImageUrl: "https://opengraph.githubassets.com/febe1e5c9c0658e14db950511757e74a43e1a32385c38740433f5819e25456a4/bugsnotabunny/corosig"
---

# 🐟 COROSIG 🐟

Corosig (properly spelled as \[karа́s'ik\]) is a crossplatform (currently just POSIX) library for using C++20 coroutines safely after your application crashes. In POSIX systems this means operating inside C library's signal handlers.

## Why signal handlers are ✨different✨?

In POSIX, signal handlers, which are used to handle crashes, are very restrictive environments. There is not a lot of things one can do safely inside it. There should be no allocations and syscalls which are not marked as [signal-safe](https://man7.org/linux/man-pages/man7/signal-safety.7.html). Also calls to global objects must be kept to the minimum since they might be invalidated by the moment sighandler is entered.

Most of the time when signal is received it is possible to just set some flag somewhere, exit handler and after that handle occured signal somewhere in main event loop. This aproach is recommended, since it is much easier to follow.
