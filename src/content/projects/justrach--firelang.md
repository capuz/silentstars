---
repo: "justrach/firelang"
name: "firelang"
description: "A programming language for AI agents, built to evolve. Fire checks contracts, compiles to native code and WebAssembly, and lets agents build on each other’s optimizations."
readmeQualityOk: true
url: "https://github.com/justrach/firelang"
homepage: "https://firelang.si"
language: "Shell"
languages: ["Shell"]
languagePcts: [21]
topics: ["ai-agents", "coding-agent", "compiler", "design-by-contract", "evolutionary-computation", "formal-verification", "hill-climbing", "native-code", "programming-language", "self-hosting"]
stars: 56
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-12-15T03:51:01Z"
lastCommitAt: "2026-12-16T16:46:04Z"
lastReleaseAt: "2026-12-16T16:26:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 35
maintainers: ["justrach", "Tokarzewski"]
openGraphImageUrl: "https://opengraph.githubassets.com/d237b25294775b79374af523562f4ff14c40b5f5052546a33a90b220b7c01ccf/justrach/firelang"
---

## What if we could use natural selection to build a programming language?

**Fire is a programming language for AI agents, built to evolve with them.** You write down what a program must do. Agents try different ways to do it. Fire checks each candidate against that promise. The winners become the starting point for the next generation.

Who decides what counts as a win? For a teacher running a reading app on old phones, it might be getting through a school day on one charge. We want her test to shape the compiler just as much as a benchmark written by a computer scientist.

[Read A Darwinian language](https://firelang.si/blog/manifesto) and try switching off the sparks. You’ll see how a program can pass a check and still miss the point.

## One function, one promise

Take a [circular buffer](https://github.com/justrach/firelang/blob/HEAD/examples/ring.fire) with eight slots. After slot seven, the next slot must be zero. What if the buffer has a million slots?

```fire
def next(i: u64, n: u64) : u64
  requires i < n
  ensures result < n
:= (i + 1) % n

theorem wraps(n: u64) :
  n > 0 → next(n - 1, n) = 0 := by decide

#eval next(6, 8)
#eval next(7, 8)
```
