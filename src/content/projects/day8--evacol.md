---
repo: "day8/evacol"
name: "evacol"
description: "An immutable, columnar EAV database for ClojureScript with incrementally maintained Datalog views. Sizzling speed."
readmeQualityOk: true
url: "https://github.com/day8/evacol"
homepage: "https://day8.github.io/evacol/"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [82]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-24T09:06:22Z"
lastCommitAt: "2026-12-27T18:27:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["mike-thompson-day8"]
openGraphImageUrl: "https://opengraph.githubassets.com/270ab3a4b456899cf009fae437225bf98f4463a46a2d2421c4008b6748fbc41f/day8/evacol"
---

# EvaCol

**EvaCol** is a ClojureScript library that provides an immutable,
in-memory entity–attribute–value (EAV) database with incrementally maintained
Datalog views.

> **Warning**
>
> This is currently just a prototype (with promise)

## What's interesting?

* **Very fast queries and bulk loads.** Both come from a
  [~~novel~~](https://day8.github.io/evacol/novel/)
  columnar index structure.
* **Incrementally maintained Datalog queries.** Drawing on ideas from
  [differential dataflow](https://www.cidrdb.org/cidr2013/Papers/CIDR13_Paper111.pdf),
  [materialised views](https://day8.github.io/evacol/views/)
  update as the underlying facts change. Multiple re-frame2
  subscriptions can share a view until the last subscriber disappears.
* **Small implementation and bundle.** Approximately 3,400 lines of
  ClojureScript. Adding EvaCol to our sample application costs just
  21.3 KiB of gzipped JavaScript, or 24.6 KiB with live queries.
