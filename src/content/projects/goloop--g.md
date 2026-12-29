---
repo: "goloop/g"
name: "g"
description: "The do package is a Go utility package that provides common and safe helper functions like short If or checking if a value is null, etc."
readmeQualityOk: true
url: "https://github.com/goloop/g"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["golang", "helpers", "tools", "utils"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-05-29T21:41:43Z"
lastCommitAt: "2026-12-29T14:38:20Z"
lastReleaseAt: "2023-07-01T13:00:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 61
undervaluedScore: 37
maintainers: ["goloop"]
openGraphImageUrl: "https://opengraph.githubassets.com/1efefeabe4be798aaddf916bb9c3aab273a831c3c01e036a77b8beda686f33d7/goloop/g"
---

# g

`g` is a comprehensive utility library for Go - a flat collection of small,
generic, type-safe helpers for the tasks you write over and over: conditionals,
collection and set operations, math, string cleaning, date parsing and more.

It favours correctness and predictable performance: hot paths delegate to the
standard library (`slices`, `maps`, `cmp`, `math/rand/v2`), edge cases (empty
input, `NaN`, overflow, degenerate ranges) are handled deterministically instead
of panicking, and there is no hidden concurrency.
