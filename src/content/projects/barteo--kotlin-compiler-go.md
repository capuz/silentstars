---
repo: "barteo/kotlin-compiler-go"
name: "kotlin-compiler-go"
description: "A Kotlin compiler for the JVM in Go, 10x faster than kotlinc"
readmeQualityOk: true
url: "https://github.com/barteo/kotlin-compiler-go"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["compiler", "go", "jvm", "kotlin"]
stars: 32
forks: 2
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-10-31T11:02:08Z"
lastCommitAt: "2026-12-20T09:41:56Z"
lastReleaseAt: "2026-12-09T00:25:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 46
maintainers: ["barteo", "iboalali"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f131659c86d41cc1ff812f15ae25b2ea35f1690b08d82d3b5c9a9c502bcf7ee/barteo/kotlin-compiler-go"
discussionCount: 0
---

# kotlin-compiler-go: a Kotlin compiler in Go

`kc` is a Kotlin compiler for the JVM, written in Go. On real libraries
it compiles 10x faster or more than `kotlinc` in a warm Gradle daemon, and
uses a seventh to a tenth of the memory. The libraries it builds pass their own test
suites ([Survey of real code](https://github.com/barteo/kotlin-compiler-go/blob/HEAD/docs/survey.md)). It passes all 7,328
`kotlinc` box tests that it runs, and agrees with `kotlinc` on every one
of the 10,862 diagnostics tests it runs ([Conformance](https://github.com/barteo/kotlin-compiler-go/blob/HEAD/docs/conformance.md)).

It is a prototype: it compiles most of Kotlin but not all of it, and it
checks less than `kotlinc` does ([What it doesn't do](#what-it-doesnt-do)).

## Results

`kc` against `kotlinc` 2.5.0 on a Linux x86_64 cloud machine (4 CPUs,
15 GB), JDK 21: the compile tasks of a Gradle 8.14.3 build, rebuilt in one
warm daemon. `kotlinc` runs warm in the Kotlin daemon, and `kc` on the
`kc -serve` processes the daemon keeps
([the init script](#use-it-in-a-gradle-build)), on one core (`kc -j 1`).
