---
repo: "day8/re-frame2-dataflow"
name: "re-frame2-dataflow"
description: "An immutable, columnar EAV database for ClojureScript with incrementally maintained Datalog views."
readmeQualityOk: true
url: "https://github.com/day8/re-frame2-dataflow"
homepage: "https://day8.github.io/re-frame2-dataflow/"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [79]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-24T09:06:22Z"
lastCommitAt: "2026-12-26T12:00:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["mike-thompson-day8"]
openGraphImageUrl: "https://opengraph.githubassets.com/9857d09c35bdb52228fa475924156bc022aa201f4fa4b589cc0135783067dcd3/day8/re-frame2-dataflow"
---

# re-frame2-dataflow

**re-frame2-dataflow** is a ClojureScript library that provides an immutable,
in-memory entity–attribute–value (EAV) database with incrementally maintained
Datalog views.

> **Warning**
>
> This is currently just a prototype (with promise)

## What's interesting?

* **A very fast, columnar EAV and Datalog implementation.** A [~~novel~~](https://day8.github.io/re-frame2-dataflow/novel/) representation of EAV using
  paired vectors enables efficient, vectorised queries without maintaining
  multiple covering indexes. It exploits JavaScript typed arrays,
  compact encodings and optional WebAssembly SIMD.
* **Incrementally maintained Datalog queries.** Drawing on ideas from
  differential dataflow, materialised views update as the underlying
  facts change. Multiple re-frame2 subscriptions can share a view until
  the last subscriber disappears.
* **Small implementation and bundle.** Approximately 3,000 lines of
  ClojureScript. Adding Dataflow to our sample application costs just
  22.5 KiB of gzipped JavaScript, or 24.4 KiB with live queries.
