---
repo: "aquemy/HCBR"
name: "HCBR"
description: "Hypergraph Case-Based Reasoning"
readmeQualityOk: true
url: "https://github.com/aquemy/HCBR"
language: "C++"
languages: ["C++", "Gnuplot"]
languagePcts: [38, 29]
topics: ["hypergraphs", "case-based-reasoning", "machine-learning"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2017-07-27T10:56:55Z"
lastCommitAt: "2026-12-24T12:35:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 38
maintainers: ["aquemy"]
openGraphImageUrl: "https://opengraph.githubassets.com/889fc5ee960fc94466d897775f4f415f7abbe8f2d5d7e5cb59e9f2061395e5ed/aquemy/HCBR"
---

# HCBR: Hypergraph Case-Based Reasoning

A binary classifier for unstructured feature spaces. Each training case is a hyperedge over the
features that describe it; the intersections of the hyperedges partition the feature space, and the
support for each class is a convex combination over the elements of that partition.

## Requirements

- CMake 3.25 or later
- A C++23 compiler: GCC 14, Clang 19 or Apple clang 16, or later

The test framework and the command-line parser are downloaded at pinned versions during
configuration. There is nothing else to install.

## Build and test

```
cmake --workflow --preset dev        # configure, build, run the tests
cmake --workflow --preset release    # the same, optimised
cmake --workflow --preset asan-ubsan # under AddressSanitizer and UndefinedBehaviorSanitizer
cmake --workflow --preset tsan       # under ThreadSanitizer
```

Each preset builds into `build/<preset>`; `cmake --list-presets` shows them all.

## The `hcbr` command

The `release` preset builds the command at `build/release/apps/hcbr`.
