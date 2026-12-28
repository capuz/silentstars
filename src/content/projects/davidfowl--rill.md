---
repo: "davidfowl/rill"
name: "rill"
description: "Fast networking runtime for .NET"
readmeQualityOk: true
url: "https://github.com/davidfowl/rill"
language: "C#"
languages: ["C#", "JavaScript"]
languagePcts: [33, 26]
stars: 79
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-27T09:09:30Z"
lastCommitAt: "2026-12-28T13:28:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 29
maintainers: ["davidfowl"]
openGraphImageUrl: "https://opengraph.githubassets.com/13fe2eb5835576012d31b1d0d81352a6dca1bfb92fa58138a4c7cfa8b2d63a41/davidfowl/rill"
---

# Rill

**Rill is an experimental TCP runtime for .NET 11.** Build a server by writing a protocol and choosing how its connections share a fixed set of worker threads. Rill handles nonblocking socket I/O, buffering and timers on Linux, macOS and Windows.

[Try it](#try-it) · [Protocol API](https://github.com/davidfowl/rill/blob/HEAD/docs/protocol.md) · [Architecture](https://github.com/davidfowl/rill/blob/HEAD/docs/architecture.md) · [Benchmarks](#benchmarks) · [Memory](#memory) · [TLA+ model](https://github.com/davidfowl/rill/blob/HEAD/model/README.md)

## Why build Rill?

A cache can answer a pipeline of requests in one write. A file server benefits from sending large chunks at once. A real-time service needs a quiet connection to wake up on time even when its neighbor is downloading a megabyte.

Rill lets you choose how long a busy connection keeps a worker. During a **turn**, one worker has exclusive access to the connection and its state. The default scheduler limits how many bytes and frames a connection can process per turn. The `Quantum` setting controls the byte budget. Your protocol can yield earlier, pause reads or set a deadline for the next callback.
