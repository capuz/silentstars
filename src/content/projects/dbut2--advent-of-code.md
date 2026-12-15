---
repo: "dbut2/advent-of-code"
name: "advent-of-code"
description: "Advent of Code Go solutions for most of 2020-2026"
readmeQualityOk: true
url: "https://github.com/dbut2/advent-of-code"
homepage: "https://adventofcode.com"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["advent-of-code", "aoc", "advent-of-code-go", "go", "aoc-go", "advent-of-code-2026"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2021-12-01T05:34:22Z"
lastCommitAt: "2026-12-15T23:35:40Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 53
maintainers: ["dbut2", "dylan-botler[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cb27ce5b91208a055aea939b530a3d56280ce100bc61c4c1acd66b4b7874a2a/dbut2/advent-of-code"
---

# aoc
### Advent of Code

Advent of Code solutions for some of 2020-2026, mostly in Go

All Go solutions should be runnable through `go run`ning the **file**.
For each solution you can either provide your input inside each days solution in `input.txt`, or set your `AOC_SESSION` env var and the input will be fetched for you.

e.g.
```shell
$ go run ./2026/01/01.go
```

Only solutions for the current year are guaranteed to be runnable, there is some efforts in resolving issues from previous years though the solutions exist just for reference at that point.

### Utility Packages

Included are some utility functions and packages to increase efficiency of solving.

Notable examples:
- **Harness**: Framework for running each challenge, handling input and managing expectations of test example input and output.
- **Lists**: Implementation of stack, queue, linked list, and doubly linked list.
- **Math**: Generic mathematical functions replacing the use of the builtins `float64` functions.
- **Space**: Data structures for dealing with 2D and 3D spacial problems with integer based coordinate systems.
- **Algorithms**: Implementations of well known cs algorithms such as Dijkstra's.
