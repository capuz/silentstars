---
repo: "alxkm/java-concurrency-patterns"
name: "java-concurrency-patterns"
description: "Concurrency patterns with benchmarks behind the claims and jcstress behind the memory model"
readmeQualityOk: true
url: "https://github.com/alxkm/java-concurrency-patterns"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["collections", "concurrency", "concurrent-programming", "education", "educational", "java", "multithreading", "threading", "threadpool"]
stars: 88
forks: 28
openIssues: 0
closedIssues: 21
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-11-21T21:53:34Z"
lastCommitAt: "2026-12-23T10:44:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 51
maintainers: ["alxkm", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dce23e76e3fdc42cf2161f40711a6dc9780128a98731f0d501cfb3def18d9f5f/alxkm/java-concurrency-patterns"
---

# Java Concurrency Patterns

Concurrency examples that are measured, not asserted. Every performance claim here has a benchmark
behind it, every antipattern has a test that catches it failing, and the memory model section proves
its point with jcstress instead of prose.

Here is why `volatile` exists, in something you can run in the next thirty seconds:

```
$ ./gradlew runExample -Pexample=VisibilityExample
plain field    -> reader observed the write: false     <- still spinning, forever
volatile field -> reader observed the write: true
```

The reader spins on a flag another thread sets. With a plain field it never stops: nothing in the loop
writes the flag, so the JIT may hoist the read out and turn `while (!flag)` into `if (!flag) while
(true)`. That is legal precisely because no happens-before edge exists between the writer's store and
the reader's load. One keyword creates the edge that forbids it.
