---
repo: "clojure-finance/clojask"
name: "clojask"
description: "Clojask is a Clojure data processing framework with parallel computing on larger-than-memory datasets"
readmeQualityOk: true
url: "https://github.com/clojure-finance/clojask"
homepage: "https://clojure-finance.github.io/clojask-website"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [98]
topics: ["big-data", "clojure", "dataframe", "parallel-computing"]
stars: 127
forks: 5
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 7
recentReleases: 4
createdAt: "2021-04-14T03:06:56Z"
lastCommitAt: "2026-12-27T07:46:00Z"
lastReleaseAt: "2026-10-20T17:18:50Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 46
maintainers: ["buehlmaier"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5e5e555e0846d9d0eaa99a0988e5e199d72c7cca410b948ba75f0373f98cc29/clojure-finance/clojask"
---

# Clojask

A Clojure dataframe library for **larger-than-memory** datasets. Process millions of rows with lazy evaluation and parallel execution—all with familiar dataframe operations.

## Why Clojask?

| Feature | Description |
|---------|-------------|
| **Larger than memory** | Stream data from disk—no need to fit everything in RAM |
| **Lazy & parallel** | Operations are pipelined and executed across multiple threads |
| **Relational operations** | Filter, transform, group-by, aggregate, join, with arbitrary Clojure functions |
| **File-to-file** | Read CSV in, write CSV out, with built-in IO |
| **Native types** | Works with standard Clojure and Java types |
| **Handles very large files** | Finished an 80M-row [benchmark](https://clojure-finance.github.io/clojask-website/pages-output/about/#benchmarks) that Dask could not (2021, Clojask 1.x) |

## Quick Start

**Add to project.clj:**
```clojure
[com.github.clojure-finance/clojask "2.2.0"]
```

**Or deps.edn:**
```clojure
com.github.clojure-finance/clojask {:mvn/version "2.2.0"}
```

As a git or `:local/root` dependency, Clojask has three small Java classes to
compile first: run `clojure -X:deps prep` once in your project.
